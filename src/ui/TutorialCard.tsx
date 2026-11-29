import { COARSE, useMediaQuery } from '../input/useMediaQuery'
import { CATCH_UP, catchUpLine, catchUpList, TUTORIALS, wordingFor } from '../sim/tutorials'
import { useGame } from '../state/store'

/**
 * A walkthrough's card, when a feature first comes up: what it is in a few
 * bullets, and Walk me through it, Later (kept in the guide's Tutorials tab)
 * or Don't show these. The game waits while it's up.
 */
export function TutorialCard() {
  const id = useGame((s) => s.tutorialCard)
  const touch = useMediaQuery(COARSE)
  if (!id) return null
  if (id === CATCH_UP) return <CatchUpCard />
  const t = TUTORIALS[id]
  const game = useGame.getState()
  return (
    <div className="modal-backdrop">
      <div className="panel day-summary tutorial-card" role="dialog" aria-label={t.title}>
        <div className="info-kicker">New</div>
        <h2>{t.title}</h2>
        <ul className="tutorial-bullets">
          {t.card.map((line, i) => (
            <li key={i}>{wordingFor(line, touch)}</li>
          ))}
        </ul>
        <button className="btn btn-primary" autoFocus onClick={() => game.startTutorial(id)}>
          Walk me through it
        </button>
        <button className="btn" onClick={() => game.laterTutorial()}>
          Later
          <span className="title-save">Find it in How to play, under Tutorials</span>
        </button>
        <button className="btn" onClick={() => game.setTutorialsOn(false)}>
          Don&apos;t show these
          <span className="title-save">Turn them back on in the sound and settings panel</span>
        </button>
      </div>
    </div>
  )
}

/**
 * The catch-up for a save from before walkthroughs: what it has unlocked,
 * kept for the guide's Tutorials tab to start one at a time. Esc is Not now.
 */
function CatchUpCard() {
  const tutorialsSeen = useGame((s) => s.tutorialsSeen)
  const ids = catchUpList(useGame.getState(), tutorialsSeen)
  const game = useGame.getState()
  return (
    <div className="modal-backdrop">
      <div className="panel day-summary tutorial-card" role="dialog" aria-label="Walkthroughs">
        <div className="info-kicker">New</div>
        <h2>Walkthroughs</h2>
        <p>{catchUpLine(ids.length)}</p>
        <ul className="tutorial-bullets">
          {ids.map((id) => (
            <li key={id}>{TUTORIALS[id].title}</li>
          ))}
        </ul>
        <button className="btn btn-primary" autoFocus onClick={() => game.answerCatchUp(true)}>
          Show me the list
          <span className="title-save">How to play, under Tutorials</span>
        </button>
        <button className="btn" onClick={() => game.answerCatchUp(false)}>
          Not now
          <span className="title-save">They stay in the Tutorials tab</span>
        </button>
      </div>
    </div>
  )
}
