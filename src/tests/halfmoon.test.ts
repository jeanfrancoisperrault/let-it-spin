import { describe, expect, it } from 'vitest';
import { FRAME_COUNT, LeverDrag, frameAt, nearestMode, positionOf, showsModeHint } from '../ui/halfmoon-model';

describe('half-moon lever', () => {
  it('places slow left, brake center, fast right', () => {
    expect([positionOf('slow'), positionOf('brake'), positionOf('fast')]).toEqual([-1, 0, 1]);
  });

  it('snaps to the nearest of the three positions', () => {
    expect([-1.4, -0.6, -0.4, 0, 0.4, 0.6, 3].map(nearestMode))
      .toEqual(['slow', 'slow', 'brake', 'brake', 'brake', 'fast', 'fast']);
  });

  it('shows the rendered frame of each position: slow first, brake in the middle, fast last', () => {
    expect([frameAt(-1), frameAt(0), frameAt(1)]).toEqual([0, FRAME_COUNT >> 1, FRAME_COUNT - 1]);
  });

  it('steps through every frame in between while the lever moves', () => {
    expect(frameAt(-0.5)).toBe(3);
    expect(frameAt(0.49)).toBe(9);
    expect(frameAt(7)).toBe(FRAME_COUNT - 1);
  });
});

describe('half-moon drag: nothing is sent before the release', () => {
  it('crossing brake on the way from slow to fast yields fast only', () => {
    const d = new LeverDrag('slow', -1);
    d.move(-0.3);
    d.move(0);
    d.move(0.9);
    expect(d.release()).toBe('fast');
  });

  it('sends nothing when released where it started', () => {
    const d = new LeverDrag('slow', -1);
    d.move(0.8);
    d.move(-0.9);
    expect(d.release()).toBeNull();
  });

  it('a press on the track away from the lever chooses that position', () => {
    expect(new LeverDrag('slow', 0.95).release()).toBe('fast');
  });

  it('a plain press on the lever sends nothing', () => {
    expect(new LeverDrag('brake', 0.1).release()).toBeNull();
  });

  it('with an unknown mode, the ghosted lever rests at center: pressing it sends nothing', () => {
    expect(new LeverDrag(null, 0).release()).toBeNull();
    expect(new LeverDrag(null, 0.3).release()).toBeNull();
  });

  it('with an unknown mode, moving to an end sends that mode', () => {
    expect(new LeverDrag(null, -0.9).release()).toBe('slow');
    expect(new LeverDrag(null, 0.9).release()).toBe('fast');
  });

  it('keeps the lever within its track', () => {
    const d = new LeverDrag('brake', 0);
    d.move(5);
    expect(d.position).toBe(1);
  });
});

describe('half-moon hint: mode not known yet', () => {
  it('shows once the dump is loaded and no mode was sent or reported', () => {
    expect(showsModeHint({ loaded: true, mode: null })).toBe(true);
  });

  it('hides while waiting for the dump, and once a mode is known', () => {
    expect(showsModeHint({ loaded: false, mode: null })).toBe(false);
    expect(showsModeHint({ loaded: true, mode: 'brake' })).toBe(false);
  });
});
