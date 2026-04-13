import { describe, it, expect, vi } from 'vitest';
import { createPhaseOrchestrator } from '../core/phaseOrchestrator';

vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
  return setTimeout(() => cb(performance.now()), 0) as unknown as number;
});
vi.stubGlobal('cancelAnimationFrame', (id: number) => clearTimeout(id));

describe('createPhaseOrchestrator', () => {
  it('starts at display phase', () => {
    const orch = createPhaseOrchestrator('common');
    expect(orch.getPhase()).toBe('idle');
    orch.start();
    expect(orch.getPhase()).toBe('display');
    orch.destroy();
  });
  it('calls onPhaseChange callback', async () => {
    const onChange = vi.fn();
    const orch = createPhaseOrchestrator('common', { onPhaseChange: onChange });
    orch.start();
    await new Promise(r => setTimeout(r, 600));
    expect(onChange).toHaveBeenCalled();
    orch.destroy();
  });
  it('destroy stops progression', () => {
    const orch = createPhaseOrchestrator('premium');
    orch.start();
    orch.destroy();
    expect(orch.getPhase()).not.toBe('reveal');
  });
});
