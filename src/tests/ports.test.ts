// Automatic choice of the MIDI port at startup and when ports change.
import { describe, expect, it } from 'vitest';
import { pickPort } from '../midi/ports';

const port = (name: string) => ({ id: name, name });

// A Mac with a network session, listed first by Chrome (seen on 2026-12-07).
const MAC = [port('Réseau DM12'), port('MIDISPORT 2x2 Anniv A '), port('MIDISPORT 2x2 Anniv B ')];

describe('pickPort', () => {
  it('takes the first real port, skipping the network session', () => {
    expect(pickPort(MAC)?.name).toBe('MIDISPORT 2x2 Anniv A ');
    expect(pickPort([port('IAC Driver Bus 1'), port('UM-ONE')])?.name).toBe('UM-ONE');
  });

  it('never picks a network session or a virtual bus on its own', () => {
    expect(pickPort([port('Réseau DM12'), port('Network Session 1'), port('IAC Driver Bus 1'), port('loopMIDI Port')])).toBeUndefined();
  });

  it('keeps the port the owner chose last, even a network session', () => {
    expect(pickPort(MAC, 'MIDISPORT 2x2 Anniv B ')?.name).toBe('MIDISPORT 2x2 Anniv B ');
    expect(pickPort(MAC, 'Réseau DM12')?.name).toBe('Réseau DM12');
  });

  it('ignores a remembered port that is not plugged in', () => {
    expect(pickPort(MAC, 'UM-ONE')?.name).toBe('MIDISPORT 2x2 Anniv A ');
  });

  it('returns nothing when there is no port', () => {
    expect(pickPort([])).toBeUndefined();
  });
});
