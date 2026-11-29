// A row of 1-5 buttons for the review form. Works with keyboard and screen readers (it is a radio group).
// Owner: Tung Bach

export default function RatingInput({ name, label, value, onChange, lowLabel, highLabel }) {
  return (
    <fieldset className="rating-input">
      <legend>{label}</legend>
      <div className="rating-buttons">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={`rating-choice ${value === n ? 'selected' : ''}`}>
            <input type="radio" name={name} value={n} checked={value === n} onChange={() => onChange(n)} />
            <span>{n}</span>
          </label>
        ))}
      </div>
      {(lowLabel || highLabel) && (
        <div className="rating-scale small muted">
          <span>1 = {lowLabel}</span>
          <span>5 = {highLabel}</span>
        </div>
      )}
    </fieldset>
  );
}
