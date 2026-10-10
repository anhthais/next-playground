export function RuntimeCorePoster() {
  return (
    <div aria-hidden="true" className="runtime-core-poster">
      <span className="runtime-core-poster__ring runtime-core-poster__ring--one" />
      <span className="runtime-core-poster__ring runtime-core-poster__ring--two" />
      <span className="runtime-core-poster__ring runtime-core-poster__ring--three" />
      <span className="runtime-core-poster__core" />
      {Array.from({ length: 8 }, (_, index) => (
        <span className={`runtime-core-poster__node runtime-core-poster__node--${index + 1}`} key={index} />
      ))}
    </div>
  );
}
