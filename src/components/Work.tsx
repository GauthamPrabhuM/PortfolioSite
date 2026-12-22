/* eslint-disable @next/next/no-img-element */
import { ROLES } from '@/lib/data'

export function Work() {
  return (
    <section className="wrap section" id="work">
      <div className="work_head">
        <span className="logo"><img src="/assets/logos/cisco.png" alt="" /></span>
        <div>
          <h2>Cisco</h2>
          <p>Software engineer, 2024 to now</p>
        </div>
      </div>

      <article className="card split">
        <div className="board">
          <div className="board_in">
            <img src="/assets/work/board.webp" alt="Rendered circuit board with one faulty chip outlined in amber" width={2400} height={1230} loading="lazy" />
            <img className="board_off" src="/assets/work/board-off.webp" alt="" width={2400} height={1230} loading="lazy" />
            <span className="tag tag_board">Fault found</span>
          </div>
        </div>
        <div className="card_text">
          <h3>An AI agent that finds out why hardware fails its tests</h3>
          <p>I lead its development. It runs in factories worldwide.</p>
          <p className="result"><b>About 70%</b> of failures that used to go unexplained now get a cause.</p>
        </div>
      </article>

      <div className="two">
        <article className="card">
          <div className="gap">
            <img src="/assets/work/connector.webp" alt="Rendered connector sitting unevenly in its socket, with the gap marked" width={1500} height={1000} loading="lazy" />
            <span className="gap_box"><span className="tag">Gap</span></span>
          </div>
          <div className="card_text">
            <h3>Cameras that spot loose connectors</h3>
            <p>Computer vision on assembly lines in several factories. It replaced checks done by eye.</p>
          </div>
        </article>

        <article className="card">
          <div className="chat" role="img" aria-label="Example chat: someone asks for help, the agent answers and the request is closed">
            <p className="ask">My test station can’t reach the server. Can someone help?</p>
            <p className="reply">Its access expired this morning. I’ve sent you the renewal steps.</p>
            <p className="ask">That worked, thanks!</p>
            <p className="done">
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="10" /><path d="m5.8 10.3 2.8 2.8 5.6-6" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Closed without an engineer
            </p>
          </div>
          <div className="card_text">
            <h3>A support agent for routine requests</h3>
            <p>It resolves <b>30%</b> of them on its own. I helped build it. The chat above is an example.</p>
          </div>
        </article>
      </div>

      <p className="sum">
        Together, the two agents cut support cases by <b>35%</b> and time to resolve them by <b>40%</b>, saving about <b>$450,000</b> a year.
      </p>

      <ol className="roles">
        {ROLES.map(r => (
          <li key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.line}</p>
            <span>{r.dates}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
