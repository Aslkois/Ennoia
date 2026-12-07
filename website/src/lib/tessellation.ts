/**
 * Adaptive tessellation: a square grid whose cells subdivide as a quadtree
 * around a focal point and merge again as it moves away. Used by the home
 * page hero and the social preview. See DESIGN.md, section 9.
 *
 * Every node animates toward its target state at a fixed rate. A level starts
 * to split once the level above it is mostly split, and only merges after the
 * level below it has merged, so subdivision spreads inward and merging
 * retracts outward.
 */

export interface TessellationOptions {
  /** Deepest subdivision level below the root cells. */
  maxDepth: number;
  /** Split radius for each depth, in root cell sizes, measured to the cell center. */
  radius: (depth: number) => number;
  /** A split cell merges only beyond radius x this factor, so cells near the edge do not oscillate. */
  hysteresis: number;
  /** Fill radius for each depth, in root cell sizes. */
  fillRadius: (depth: number) => number;
  /** Share of eligible leaf cells filled at each depth, 0 to 1. */
  density: (depth: number) => number;
  /** Shallowest depth that may be filled. */
  minFillDepth: number;
  /** Seconds for a cell to split or merge, and for a fill to appear or clear. */
  splitTime: number;
  fillTime: number;
  /** Space between a fill and the cell's borders, in CSS pixels, for a cell of side s. */
  gap: (s: number) => number;
}

export interface TessellationColors {
  line: string;
  fill: string;
}

interface Cell {
  x: number;
  y: number;
  s: number;
  depth: number;
  /** Split progress, 0 (whole) to 1 (four children). */
  t: number;
  /** Fill progress, 0 to 1. */
  f: number;
  /** Stable pseudo-random value for this cell, so fills never flicker. */
  h: number;
  kids: Cell[] | null;
  wants: boolean;
}

/** Stable hash of a cell position to [0, 1). */
function hash(ix: number, iy: number, depth: number): number {
  let n = (ix * 374761393 + iy * 668265263 + depth * 2147483647) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  n ^= n >>> 16;
  return (n >>> 0) / 4294967296;
}

const ease = (v: number) => v * v * (3 - 2 * v);

/** Split progress at which a cell's children may begin to split or fill. */
const SPLIT_HANDOFF = 0.6;

function makeCell(x: number, y: number, s: number, depth: number): Cell {
  return { x, y, s, depth, t: 0, f: 0, h: hash(Math.round(x / s), Math.round(y / s), depth), kids: null, wants: false };
}

export class Tessellation {
  readonly cols: number;
  readonly rows: number;
  readonly size: number;
  private roots: Cell[] = [];

  constructor(
    readonly width: number,
    readonly height: number,
    rows: number,
    private o: TessellationOptions,
  ) {
    this.rows = Math.max(1, rows);
    this.size = height / this.rows;
    this.cols = Math.max(1, Math.ceil(width / this.size));
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        this.roots.push(makeCell(c * this.size, r * this.size, this.size, 0));
      }
    }
  }

  /** Advance every cell toward the state the focal point (fx, fy) asks for. */
  update(fx: number, fy: number, dt: number) {
    const ds = dt / this.o.splitTime;
    const df = dt / this.o.fillTime;
    let moving = false;
    const visit = (c: Cell, parentReady: boolean): void => {
      const d = Math.hypot(c.x + c.s / 2 - fx, c.y + c.s / 2 - fy) / this.size;
      const r = this.o.radius(c.depth);
      const canSplit = c.depth < this.o.maxDepth && parentReady;
      c.wants = canSplit && (d < r || (c.wants && d < r * this.o.hysteresis));

      // children merge and clear before this cell retracts
      let kidsIdle = true;
      if (c.kids) {
        for (const k of c.kids) {
          visit(k, c.wants && c.t >= SPLIT_HANDOFF);
          if (k.t > 0 || k.f > 0 || k.kids) kidsIdle = false;
        }
      }

      const isLeaf = !c.wants && c.t === 0;
      const fillTarget =
        isLeaf &&
        parentReady &&
        c.depth >= this.o.minFillDepth &&
        d < this.o.fillRadius(c.depth) &&
        c.h < this.o.density(c.depth)
          ? 1
          : 0;
      if (c.f !== fillTarget) {
        c.f = fillTarget > c.f ? Math.min(1, c.f + df) : Math.max(0, c.f - df);
        moving = true;
      }

      if (c.wants && c.f === 0) {
        if (!c.kids) {
          const h = c.s / 2;
          c.kids = [
            makeCell(c.x, c.y, h, c.depth + 1),
            makeCell(c.x + h, c.y, h, c.depth + 1),
            makeCell(c.x, c.y + h, h, c.depth + 1),
            makeCell(c.x + h, c.y + h, h, c.depth + 1),
          ];
        }
        if (c.t < 1) {
          c.t = Math.min(1, c.t + ds);
          moving = true;
        }
      } else if (!c.wants && kidsIdle && c.t > 0) {
        c.t = Math.max(0, c.t - ds);
        moving = true;
        if (c.t === 0) c.kids = null;
      } else if (!c.wants && kidsIdle && c.kids && c.t === 0) {
        c.kids = null;
      }
    };
    for (const c of this.roots) visit(c, true);
    return moving;
  }

  /**
   * Cells currently drawn (a cell counts as split once it is more than half way), and the
   * cells a uniform grid at the finest level would need for the same field. The hero ledger
   * shows both: the picture is the argument, and these are its own numbers.
   */
  count() {
    let drawn = 0;
    const visit = (c: Cell): void => {
      if (c.kids && c.t >= 0.5) c.kids.forEach(visit);
      else drawn++;
    };
    this.roots.forEach(visit);
    return { drawn, uniform: this.roots.length * 4 ** this.o.maxDepth };
  }

  /** Jump straight to the resting state for a focal point. */
  settle(fx: number, fy: number) {
    for (let i = 0; i < 200; i++) {
      if (!this.update(fx, fy, 10)) break;
    }
  }

  draw(ctx: CanvasRenderingContext2D, colors: TessellationColors, dpr: number) {
    const W = this.width;
    const H = this.height;
    // align 1 px lines and fills to device pixels so the borders stay crisp
    const px = (v: number) => Math.round(v * dpr) / dpr;
    const line = (v: number) => px(v) + (Math.round(dpr) % 2 === 1 ? 0.5 / dpr : 0);

    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = colors.fill;
    const fills = (c: Cell) => {
      if (c.f > 0) {
        const full = c.s - 2 * this.o.gap(c.s);
        const side = full * ease(c.f);
        const x0 = px(c.x + c.s / 2 - side / 2);
        const y0 = px(c.y + c.s / 2 - side / 2);
        const x1 = px(c.x + c.s / 2 + side / 2);
        const y1 = px(c.y + c.s / 2 + side / 2);
        if (x1 > x0 && y1 > y0) ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      }
      if (c.kids) c.kids.forEach(fills);
    };
    this.roots.forEach(fills);

    ctx.strokeStyle = colors.line;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let c = 0; c <= this.cols; c++) {
      const x = line(c * this.size);
      if (x > W) break;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
    }
    for (let r = 0; r <= this.rows; r++) {
      const y = line(Math.min(r * this.size, H - 0.5 / dpr));
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
    }
    ctx.stroke();

    // subdivision lines fade in at full length as a cell splits, and out as it merges
    const splits = (c: Cell) => {
      if (c.t <= 0) return;
      ctx.globalAlpha = ease(c.t);
      const cx = line(c.x + c.s / 2);
      const cy = line(c.y + c.s / 2);
      ctx.beginPath();
      ctx.moveTo(px(c.x), cy);
      ctx.lineTo(px(c.x + c.s), cy);
      ctx.moveTo(cx, px(c.y));
      ctx.lineTo(cx, px(c.y + c.s));
      ctx.stroke();
      if (c.kids) c.kids.forEach(splits);
    };
    this.roots.forEach(splits);
    ctx.globalAlpha = 1;
  }
}
