/** Labels for the moving line of documents. The paper itself is drawn by the scene. */
export function Conveyor() {
  return (
    <div
      className="conveyor"
      data-stage="line"
      role="img"
      aria-label="Mixed documents come in on the left, are read and checked in the middle, and leave as an ordered stack on the right. A few unusual ones go to a person first."
    >
      <span className="tag tag-in">Comes in</span>
      <span className="reader" />
      <span className="tag tag-read">Read and checked</span>
      <span className="tag tag-person">Unusual cases go to a person</span>
      <span className="tag tag-out">Ready to use</span>
    </div>
  )
}
