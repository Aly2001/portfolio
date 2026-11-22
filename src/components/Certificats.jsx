import { certificats, T } from '../data/langue.js'
import EnteteSection from './EnteteSection.jsx'
import Icone from './Icone.jsx'

// Section « Certificats » (maquette B validée) : une carte par certificat, avec l'aperçu
// et un lien vers le PDF. Le contenu vient de profil.js (certificats).
export default function Certificats() {
  if (!certificats.length) return null
  return (
    <section className="conteneur section" aria-labelledby="certificats">
      <EnteteSection id="certificats" titre={T.certificatsTitre} phrase={T.certificatsPhrase} />
      <ul className="certificats">
        {certificats.map((c) => (
          <li key={c.id} className="certificat">
            <a href={c.fichier} target="_blank" rel="noopener" className="certificat__apercu" tabIndex={-1} aria-hidden="true">
              <img src={c.apercu.image} alt={T.apercuCertificat(c.titre)} width={c.apercu.largeur} height={c.apercu.hauteur} loading="lazy" />
            </a>
            <div className="certificat__corps">
              <h3>{c.titre}</h3>
              <p>{c.organisme}</p>
              <p>{c.details} · {c.date}</p>
              <a className="lien-souligne" href={c.fichier} target="_blank" rel="noopener">
                {T.voirCertificat} <Icone nom="externe" taille={14} />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
