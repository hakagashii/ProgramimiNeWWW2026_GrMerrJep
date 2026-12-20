// Mbështjellës për një fushë formulari: etiketa + fusha (children) + gabimi ose ndihma.
// htmlFor lidh etiketën me input-in që ka të njëjtin id.
function FormField({ label, htmlFor, required = false, error, hint, children }) {
  return (
    <div className="form-field">
      {label && (
        <label className="form-label" htmlFor={htmlFor}>
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      {children}
      {error ? <p className="form-error">{error}</p> : hint && <p className="form-hint">{hint}</p>}
    </div>
  );
}

export default FormField;
