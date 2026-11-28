export default function Modals({
  contactOpen,
  onCloseContact,
  certIndex,
  onCloseCert,
}) {
  if (!contactOpen && certIndex === null) return null
  return (
    <>
      {contactOpen && (
        <div className="md open">
          <button type="button" onClick={onCloseContact}>
            ×
          </button>
        </div>
      )}
      {certIndex !== null && (
        <div className="md open" id="lb">
          <button type="button" onClick={onCloseCert}>
            ×
          </button>
        </div>
      )}
    </>
  )
}
