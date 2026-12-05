# VEO3 Cinematic Prompt Generator - Benchmark Results

## Iteration 1 Summary

| Configuration | Pass Rate | Tokens (avg) | Duration (avg) |
|--------------|-----------|--------------|----------------|
| **With Skill** | **100%** | 13,483 | 3.7s |
| Without Skill (Baseline) | 23.8% | 8,600 | 2.0s |

**Delta:** +76.2% pass rate, +56.8% tokens, +85% duration

## Per-Eval Results

### single-scene-room-transform
| Config | Pass Rate | Details |
|--------|-----------|---------|
| With Skill | 7/7 (100%) | All Five-Part Formula sections, negative prompt, locked-off camera, furniture fade-in timing, lighting continuity with hex colors, photorealistic specs, bracketed audio |
| Without Skill | 2/7 (28.6%) | Only basic negative prompt and locked-off camera mention |

### multi-scene-character-walk
| Config | Pass Rate | Details |
|--------|-----------|---------|
| With Skill | 7/7 (100%) | Full Five-Part Formula, continuity note, dolly camera, canonical locks (@OfficeWorker, @OfficeSet, @Palette with hex), walking/sitting pacing with timing, office audio |
| Without Skill | 1/7 (14.3%) | Only dolly camera mention |

### cinematic-orbital-transition
| Config | Pass Rate | Details |
|--------|-----------|---------|
| With Skill | 7/7 (100%) | Full Five-Part Formula, orbital arc specs (90°, 1.5m radius), rotation pacing (15°/s), rim light sweep sync, product photography style, no continuity note |
| Without Skill | 2/7 (28.6%) | Only orbital mention and product photography style |

## Analyst Observations

1. **Skill achieves 100% pass rate across all 21 assertions vs 23.8% baseline** - massive improvement
2. **Five-Part Formula structure is the key differentiator** - baseline never produces structured output
3. **Continuity locks (canonical handles, hex colors) only appear with skill** - critical for multi-scene chains
4. **Negative prompt comprehensiveness**: skill includes 18 exclusion terms vs baseline's 4-5
5. **Token increase 56.8% justified by 320% pass rate improvement** - excellent value
6. **Duration increase 85% acceptable for quality gain** - skill adds structured analysis steps
7. **All three eval types pass perfectly with skill** - single scene, multi-scene chain, product orbital
8. **Baseline fails on pacing details, lighting continuity, audio notation** - exactly what skill enforces

## Recommendation

Skill is production-ready. The structured Five-Part Formula output, canonical continuity locks, and comprehensive negative prompts make it dramatically more effective for Google Flow VEO3 generation than unstructured prompting.