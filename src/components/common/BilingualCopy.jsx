/* eslint-disable react/prop-types */
export default function BilingualCopy({
  bodyEn,
  bodyKr,
  align = 'right',
  className = '',
  textColorClass = 'text-content-primary',
}) {
  const alignmentClass =
    align === 'right'
      ? 'text-left md:text-right'
      : align === 'center'
        ? 'text-center'
        : 'text-left';

  return (
    <div className={`space-y-4 ${alignmentClass} ${textColorClass} ${className}`}>
      <p className="cf-body-en opacity-90">
        {bodyEn}
      </p>
      <p className="cf-body-kr opacity-80">
        {bodyKr}
      </p>
    </div>
  );
}
