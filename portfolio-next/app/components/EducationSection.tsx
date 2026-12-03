import CertificateDialog from "./CertificateDialog";
import { education, certifications, memberships } from "../data/cv";

// U+FE0E asks for the text glyph, so the arrow does not render as an emoji tile.
const ARROW = "↗︎";

export default function EducationSection() {
    return (
        <section id="education" className="section" aria-labelledby="education-title">
            <div className="container">
                <div className="section__head">
                    <h2 id="education-title" className="section__title">Education and <span className="accent">certifications</span></h2>
                </div>

                <div className="edu">
                    {education.map((e) => (
                        <article key={e.degree} className="card glass shine lift reveal">
                            <h3>{e.degree}</h3>
                            <p className="card__sub">
                                {e.schoolUrl ? <a href={e.schoolUrl}>{e.school} {ARROW}</a> : e.school}
                            </p>
                            <p className="card__meta">{e.period} · {e.location}</p>
                            {e.grade && (
                                <p className="card__stat">
                                    <strong>{e.grade.value}</strong>
                                    <span>/ {e.grade.scale} {e.grade.label}</span>
                                </p>
                            )}
                            <ul>
                                {e.details.map((d) => <li key={d}>{d}</li>)}
                            </ul>
                            {e.honours && (
                                <div className="card__clubs">
                                    <p className="card__label">Honours</p>
                                    <ul>
                                        {e.honours.map((h) => <li key={h}>{h}</li>)}
                                    </ul>
                                </div>
                            )}
                            {e.thesis && (
                                <div className="card__clubs">
                                    <p className="card__label">Thesis</p>
                                    <p><a href={e.thesis.url}>{e.thesis.title} (PDF) {ARROW}</a></p>
                                </div>
                            )}
                            {e.clubs && (
                                <div className="card__clubs">
                                    <p className="card__label">Clubs</p>
                                    <div className="skill__tags">
                                        {e.clubs.map((c) => <span key={c} className="tag">⚓ {c}</span>)}
                                    </div>
                                </div>
                            )}
                            {e.verify && (
                                <p className="card__meta" style={{ marginTop: "0.8rem" }}>
                                    Verification code {e.verify.code} · <a href={e.verify.url}>verify {ARROW}</a>
                                </p>
                            )}
                        </article>
                    ))}
                </div>

                <h3 className="sub-head">Certifications</h3>
                <ul className="cert-grid">
                    {certifications.map((c) => (
                        <li key={c.name} className="cert glass shine lift reveal">
                            <span className="cert__name">{c.name}</span>
                            <span className="cert__issuer">{c.issuer}{c.date && `, ${c.date}`}</span>
                            <span className="cert__action">
                                {c.url ? <a href={c.url}>Verify {ARROW}</a> : c.certificate ? <CertificateDialog certificate={c.certificate} /> : null}
                            </span>
                        </li>
                    ))}
                </ul>

                <h3 className="sub-head">Memberships</h3>
                <p className="inline-list">
                    {memberships.map((m) => (
                        <span key={m.name}><a href={m.url}>{m.name} {ARROW}</a> ({m.full}), {m.role}.</span>
                    ))}
                </p>
            </div>
        </section>
    );
}
