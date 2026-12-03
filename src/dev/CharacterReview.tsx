import { useEffect, useState, type ReactNode } from 'react';
import v2Original from '../../reference/character/sehaz-v2.svg';
import { AnimatedCharacter, Character, type CharacterState } from '../art/character/Character';
import { POSES, RUN, WALK } from '../art/character/poses';
import './review.css';

const H = 250; // still height in the pose sheet

function useCycle<T>(steps: { value: T; ms: number }[]) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setI((n) => (n + 1) % steps.length), steps[i].ms);
    return () => clearTimeout(t);
  }, [i, steps]);
  return steps[i].value;
}
const TELEPORT = [
  { value: 'teleport-out' as CharacterState, ms: 1000 },
  { value: 'teleport-in' as CharacterState, ms: 1600 },
];
const FACING = [
  { value: 1 as const, ms: 1500 },
  { value: -1 as const, ms: 1500 },
];

function Row({ label, note, stills, live }: { label: string; note: string; stills: ReactNode[]; live: ReactNode }) {
  return (
    <div className="prow">
      <div className="plabel">
        <b>{label}</b>
        <span>{note}</span>
      </div>
      <div className="pstills">
        {stills.map((s, i) => (
          <div className="pcell" key={i}>
            {s}
          </div>
        ))}
      </div>
      <div className="pcell live">
        {live}
        <small>animated</small>
      </div>
    </div>
  );
}

export function CharacterReview() {
  const teleport = useCycle(TELEPORT);
  const facing = useCycle(FACING);

  return (
    <main className="review">
      <h1>/dev/character</h1>
      <p className="lede">The Figma v2 character. Left: the original export. Right: the rig, at the same height, in the same pose.</p>

      <section className="refs">
        <figure>
          <img src={v2Original} alt="sehaz-v2.svg" style={{ height: 420, background: 'transparent' }} />
          <figcaption>original (sehaz-v2.svg)</figcaption>
        </figure>
        <figure>
          <Character pose={POSES.idle} height={420} />
          <figcaption>the rig, idle</figcaption>
        </figure>
      </section>

      <h2>Head close-up</h2>
      <section className="refs">
        <figure>
          <img src={v2Original} alt="sehaz-v2.svg head" style={{ height: 420, width: 'auto', objectFit: 'none', objectPosition: '0 0', clipPath: 'inset(0 0 48% 0)' }} />
          <figcaption>original</figcaption>
        </figure>
        <figure>
          <Character pose={POSES.idle} viewBox="0 -10 309 400" height={420} />
          <figcaption>rig</figcaption>
        </figure>
      </section>

      <h2>Pose sheet</h2>
      <section className="sheet">
        <Row label="Idle" note="weight on one leg, bag hand down" stills={[<Character pose={POSES.idle} height={H} />]} live={<AnimatedCharacter state="idle" height={H} />} />
        <Row
          label="Walk"
          note="contact, passing, contact, passing"
          stills={WALK.map((p, i) => (
            <Character key={i} pose={p} height={H} />
          ))}
          live={<AnimatedCharacter state="walk" height={H} />}
        />
        <Row
          label="Run"
          note="longer stride, lean, big arm swing"
          stills={RUN.map((p, i) => (
            <Character key={i} pose={p} height={H} />
          ))}
          live={<AnimatedCharacter state="run" height={H} />}
        />
        <Row
          label="Turn"
          note="right, three-quarter, left"
          stills={[1, 0, -1].map((t) => (
            <Character key={t} pose={POSES.turn} turn={t} height={H} />
          ))}
          live={<AnimatedCharacter state="idle" facing={facing} height={H} />}
        />
        <Row label="Look" note="head tilted up, hands relaxed" stills={[<Character pose={POSES.look} height={H} />]} live={<AnimatedCharacter state="look" height={H} />} />
        <Row label="Point" note="free arm out, upper right" stills={[<Character pose={POSES.point} height={H} />]} live={<AnimatedCharacter state="point" height={H} />} />
        <Row label="Wave" note="arm up, hand open" stills={[<Character pose={POSES.wave} height={H} />]} live={<AnimatedCharacter state="wave" height={H} />} />
        <Row
          label="Order"
          note="hand slightly raised, speech bubble"
          stills={[<Character pose={POSES.order} bubble="make me a ___" height={H} />]}
          live={<AnimatedCharacter state="order" height={H} />}
        />
        <Row
          label="Teleport"
          note="fully drawn, half erased from the feet, mostly erased"
          stills={[0, 0.5, 0.9].map((e) => (
            <Character key={e} pose={POSES.idle} erase={e} height={H} />
          ))}
          live={<AnimatedCharacter state={teleport} height={H} />}
        />
      </section>

      <h2>Gallery size</h2>
      <p className="lede">38% of an 832 px frame (316 px tall) against the wall and floor of the gallery: idle, walking, running.</p>
      <section className="room">
        <div className="room-wall" />
        <div className="room-floor" />
        <div className="room-folk">
          <AnimatedCharacter state="idle" height={316} />
          <AnimatedCharacter state="walk" height={316} />
          <AnimatedCharacter state="run" height={316} />
        </div>
      </section>
    </main>
  );
}
