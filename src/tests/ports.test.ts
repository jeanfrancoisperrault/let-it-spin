// Automatic choice of the MIDI port at startup and when ports change.
import { describe, expect, it } from 'vitest';
import { pickPort } from '../midi/ports';

const port = (name: string) => ({ id: name, name });

// Port names seen on the owner's Mac on 2026-12-07 (Chrome lists them in this order).
const OWNER = [port('Réseau DM12'), port('MIDISPORT 2x2 Anniv A '), port('MIDISPORT 2x2 Anniv B ')];

describe('pickPort', () => {
  it('takes MidiSport port A, whatever the model calls it', () => {
    expect(pickPort(OWNER)?.name).toBe('MIDISPORT 2x2 Anniv A ');
    expect(pickPort([port('MIDISPORT 2x2 Port B'), port('MIDISPORT 2x2 Port A')])?.name).toBe('MIDISPORT 2x2 Port A');
    expect(pickPort([port('MIDISPORT 2x2 B'), port('MIDISPORT 2x2 A')])?.name).toBe('MIDISPORT 2x2 A');
    expect(pickPort([port('USB MidiSport 2x2 (Port B)'), port('USB MidiSport 2x2 (Port A)')])?.name).toBe('USB MidiSport 2x2 (Port A)');
  });

  it('falls back to a port named after the Leslie', () => {
    expect(pickPort([port('IAC Driver Bus 1'), port('Leslie 2101')])?.name).toBe('Leslie 2101');
  });

  it('never picks a network session or a virtual bus on its own', () => {
    expect(pickPort([port('Réseau DM12'), port('Network Session 1'), port('IAC Driver Bus 1')])).toBeUndefined();
    expect(pickPort([port('Réseau DM12'), port('UM-ONE')])?.name).toBe('UM-ONE');
  });

  it('keeps the port the owner chose last, even a network session', () => {
    expect(pickPort(OWNER, 'MIDISPORT 2x2 Anniv B ')?.name).toBe('MIDISPORT 2x2 Anniv B ');
    expect(pickPort(OWNER, 'Réseau DM12')?.name).toBe('Réseau DM12');
  });

  it('ignores a remembered port that is not plugged in', () => {
    expect(pickPort(OWNER, 'UM-ONE')?.name).toBe('MIDISPORT 2x2 Anniv A ');
  });

  it('returns nothing when there is no port', () => {
    expect(pickPort([])).toBeUndefined();
  });
});
