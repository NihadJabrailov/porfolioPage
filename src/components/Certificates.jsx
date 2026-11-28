export default function Certificates({ onOpenCert }) {
  return (
    <section id="certs">
      <button type="button" onClick={() => onOpenCert(0)}>
        Sertifikat
      </button>
    </section>
  )
}
