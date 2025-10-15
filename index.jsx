\
import Head from 'next/head'
import { useMemo, useState } from 'react'
import Stat from '@/components/Stat'

const OWNER_WHATSAPP = "5549999763851"
const BRAND = {
  gray: "#545454",
  gold: "#d8ae4e",
  pink: "#dd93bd",
  blue: "#61b1e2",
  white: "#ffffff",
  black: "#0f0f0f",
}

const Section = ({ id, children, className = "" }) => (
  <section id={id} className={`w-full max-w-5xl mx-auto px-4 ${className}`}>{children}</section>
)

function Badge({ children }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
      style={{ backgroundColor: `${BRAND.gold}22`, color: BRAND.gold, border: `1px solid ${BRAND.gold}55` }}
    >
      {children}
    </span>
  )
}

const TESTIMONIALS = [
  "Em 8 semanas, perdi 6 kg e reduzi 5 cm de abdômen sem dores — a constância e os ajustes semanais fizeram toda a diferença!",
  "Ganhei força e confiança: voltei a agachar sem dor e bati meu recorde pessoal com técnica corrigida."
];

const features = [
  { title: "Treinos 100% personalizados", desc: "Plano construído para o seu objetivo, rotina e histórico de lesões." },
  { title: "Acompanhamento contínuo", desc: "Feedbacks semanais, ajustes rápidos e evolução mensurável." },
  { title: "Tecnologia + Método", desc: "App de treino, materiais didáticos e estratégia Steel Shape." },
  { title: "Resultados reais", desc: "Metodologia validada com dezenas de casos de transformação." },
]

function csvEscape(v) {
  if (v == null) return ""
  const s = String(v).replaceAll('"', '""')
  return /[",\n]/.test(s) ? `"${s}"` : s
}

export default function Page() {
  const [form, setForm] = useState({ nome: "", telefone: "", email: "", objetivo: "", consent: false, honey: "" })
  const [saved, setSaved] = useState([])
  const [submitting, setSubmitting] = useState(false)
  const valid = useMemo(() => form.nome.trim().length >= 2 && form.telefone.trim().length >= 8 && form.consent && !form.honey, [form])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }))
  }

  function normalizePhoneBR(raw) {
    const digits = raw.replace(/\D/g, "")
    if (!digits) return ""
    return digits.length >= 11 ? `${digits}` : digits
  }

  function buildWhatsAppText() {
    const lines = [
      `*Novo contato – Lista de Espera Steel Shape*`,
      `*Origem:* Instagram (bio)`,
      `*Nome:* ${form.nome}`,
      `*Telefone:* ${normalizePhoneBR(form.telefone)}`,
      form.email ? `*E-mail:* ${form.email}` : null,
      form.objetivo ? `*Objetivo:* ${form.objetivo}` : null,
    ].filter(Boolean)
    return encodeURIComponent(lines.join("\n"))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (!valid) return
    try {
      setSubmitting(true)
      const entry = {
        data: new Date().toISOString(),
        nome: form.nome.trim(),
        telefone: normalizePhoneBR(form.telefone),
        email: form.email.trim(),
        objetivo: form.objetivo.trim(),
      }
      setSaved((prev) => [entry, ...prev])

      const wa = `https://wa.me/${OWNER_WHATSAPP}?text=${buildWhatsAppText()}`
      window.open(wa, "_blank")

      setForm((f) => ({ ...f, nome: "", telefone: "", email: "", objetivo: "", consent: false }))
    } finally {
      setSubmitting(false)
    }
  }

  function copyCSV() {
    const header = ["data", "nome", "telefone", "email", "objetivo"]
    const rows = saved.map((r) => header.map((h) => csvEscape(r[h])).join(","))
    const csv = [header.join(","), ...rows].join("\n")
    navigator.clipboard.writeText(csv)
    alert("CSV copiado para a área de transferência.")
  }

  function downloadCSV() {
    const header = ["data", "nome", "telefone", "email", "objetivo"]
    const rows = saved.map((r) => header.map((h) => csvEscape(r[h])).join(","))
    const csv = [header.join(","), ...rows].join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `steelshape-lista-espera-${new Date().toISOString().slice(0,10)}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen w-full" style={{ background: `radial-gradient(1200px 600px at 80% -10%, ${BRAND.pink}22, transparent), radial-gradient(1000px 500px at -10% 10%, ${BRAND.blue}22, transparent)`, backgroundColor: BRAND.black }}>
      <Head>
        <title>Steel Shape Personal — Lista de Espera</title>
        <meta name="description" content="Método Steel Shape: treinos personalizados, acompanhamento premium e resultados reais. Sem vagas no momento — entre na lista de espera. Planos a partir de R$ 80,00/mês." />
        <meta property="og:title" content="Steel Shape Personal — Lista de Espera" />
        <meta property="og:description" content="Treine com tecnologia, estratégia e resultados reais. Cadastre-se para ser avisado(a) quando abrirmos vagas." />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>

      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-white/10">
        <div className="max-w-5xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full" style={{ background: `conic-gradient(from 90deg, ${BRAND.gold}, ${BRAND.pink}, ${BRAND.blue})` }} />
            <span className="font-extrabold tracking-tight text-white">Steel Shape Personal</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#metodo" className="hover:opacity-80 text-white">Método</a>
            <a href="#como-funciona" className="hover:opacity-80 text-white">Como funciona</a>
            <a href="#preco" className="hover:opacity-80 text-white">Planos</a>
            <a href="#provas" className="hover:opacity-80 text-white">Resultados</a>
            <a href="#lista" className="hover:opacity-80 text-white">Lista de espera</a>
          </nav>
          <a href="#lista" className="rounded-xl px-4 py-2 text-sm font-semibold" style={{ backgroundColor: BRAND.gold, color: BRAND.black }}>Inscrever-se</a>
        </div>
      </header>

      <Section>
        <div className="grid md:grid-cols-2 gap-8 py-14 md:py-20 items-center">
          <div>
            <Badge>Sem vagas no momento • Lista de espera aberta</Badge>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight text-white">
              Método <span style={{ color: BRAND.gold }}>Steel Shape</span> — treine com tecnologia, estratégia e resultados reais.
            </h1>
            <p className="mt-4 text-base md:text-lg opacity-85 text-white">
              Personal premium com acompanhamento contínuo e materiais didáticos. Tudo para você evoluir mais rápido, com segurança e constância.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#lista" className="rounded-2xl px-5 py-3 font-semibold" style={{ backgroundColor: BRAND.gold, color: BRAND.black }}>Entrar na lista de espera</a>
              <a href="#preco" className="rounded-2xl px-5 py-3 font-semibold border text-white" style={{ borderColor: `#ffffff33` }}>Ver planos</a>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <Stat label="alunas(os) transformadas(os)" value="+100" />
              <Stat label="tempo médio p/ ver resultado" value="6–8 sem" />
              <Stat label="satisfação" value="97%" />
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl ring-1" style={{ background: `linear-gradient(135deg, ${BRAND.gray}, #1b1b1b)`, boxShadow: '0 10px 40px rgba(0,0,0,.5)' }}>
              <div className="absolute inset-0 grid place-items-center text-center p-10">
                <p className="text-xl font-semibold text-white">
                  "O Steel Shape mudou minha rotina de treinos. Em 8 semanas eu já me sentia outra pessoa."
                </p>
                <p className="mt-2 text-sm opacity-70 text-white">— Cliente real (depoimento autorizado)</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden md:block rotate-1 rounded-2xl text-sm px-4 py-3"
                 style={{ backgroundColor: `${BRAND.pink}22`, border: `1px dashed ${BRAND.pink}` }}>
              *Planos a partir de <b>R$ 80,00/mês</b>
            </div>
          </div>
        </div>
      </Section>

      <Section id="metodo" className="pb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-white">O que é o Método Steel Shape?</h2>
        <p className="opacity-85 text-white">
          É a combinação de <b>treino inteligente</b>, ajustes semanais e materiais práticos que
          simplificam sua jornada. Você recebe um plano sob medida, com ênfase em técnica, postura e
          progressão segura. O foco é <b>resultado sustentável</b> — sem fórmulas genéricas.
        </p>
        <div className="mt-6 grid md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="rounded-2xl p-5 border h-full" style={{ borderColor: `#ffffff22`, background: `linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02))` }}>
              <h3 className="font-bold" style={{ color: BRAND.gold }}>{f.title}</h3>
              <p className="text-sm mt-2 opacity-85 text-white">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="como-funciona" className="py-12">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-white">Como funciona o acompanhamento</h2>
        <ol className="space-y-3 list-decimal list-inside text-sm md:text-base text-white">
          <li><b>Diagnóstico inicial:</b> entendemos objetivos, rotina, histórico e eventuais limitações.</li>
          <li><b>Plano personalizado:</b> treinos no app, com vídeo, execução e cargas adaptadas ao seu nível.</li>
          <li><b>Ajustes semanais:</b> análise de feedbacks + evolução por blocos de 4–6 semanas.</li>
          <li><b>Suporte:</b> canal direto para dúvidas e correções de técnica.</li>
        </ol>
      </Section>

      <Section id="preco" className="py-12">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Planos</h2>
          <Badge>Planos a partir de R$ 80,00/mês</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {["Essencial", "Avançado", "Premium"].map((p, i) => (
            <div key={p} className="rounded-2xl p-5 border flex flex-col" style={{ borderColor: `#ffffff22`, background: `linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02))` }}>
              <h3 className="font-bold text-lg text-white">{p}</h3>
              <p className="text-sm mt-2 opacity-80 text-white">Ideal para {i===0?"começar com constância":i===1?"evoluir com mais suporte":"máxima personalização"}.</p>
              <div className="mt-4 text-3xl font-extrabold" style={{ color: BRAND.gold }}>R$ 80,00+</div>
              <ul className="mt-3 text-sm space-y-1 opacity-85 text-white">
                <li>• Treinos personalizados no app</li>
                <li>• Ajustes semanais</li>
                <li>• Materiais didáticos</li>
              </ul>
              <div className="mt-auto pt-4">
                <a href="#lista" className="inline-block rounded-xl px-4 py-2 font-semibold w-full text-center" style={{ backgroundColor: BRAND.gold, color: BRAND.black }}>Entrar na lista</a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      
      <Section id="provas" className="py-12">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-white">Resultados e depoimentos</h2>
        <p className="text-sm md:text-base mb-6 opacity-85 text-white">
          Uma amostra do que nossas alunas e alunos já conquistaram com o Método Steel Shape.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="rounded-2xl p-5 border" style={{ borderColor: `#ffffff22`, background: `linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02))` }}>
              <p className="text-white text-sm leading-relaxed">“{t}”</p>
              <div className="mt-3 text-xs opacity-70 text-white">— Método Steel Shape</div>
            </div>
          ))}
        </div>
      </Section>


      <Section id="lista" className="py-12">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">Lista de espera</h2>
          <Badge>Sem vagas • Retomamos atendimentos em breve</Badge>
        </div>
        <p className="text-sm md:text-base mb-6 opacity-85 text-white">
          Preencha seus dados para ser avisado(a) assim que abrirmos novas vagas. Enquanto isso, você recebe conteúdos e orientações exclusivas para já começar a melhorar seus resultados.
        </p>

        <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-4 rounded-2xl p-5 border" style={{ borderColor: `#ffffff22`, background: `linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.02))` }}>
          <input type="text" name="honey" value={form.honey} onChange={handleChange} className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />

          <div className="col-span-2 md:col-span-1">
            <label className="text-sm text-white">Nome completo</label>
            <input name="nome" required value={form.nome} onChange={handleChange} placeholder="Seu nome"
                   className="mt-1 w-full rounded-xl bg-black/50 border px-3 py-2 outline-none focus:ring text-white"
                   style={{ borderColor: `#ffffff22` }} />
          </div>
          <div className="col-span-2 md:col-span-1">
            <label className="text-sm text-white">Telefone (WhatsApp)</label>
            <input name="telefone" required value={form.telefone} onChange={handleChange} placeholder="(DDD) 9xxxx-xxxx"
                   className="mt-1 w-full rounded-xl border px-3 py-2 outline-none focus:ring text-white"
                   style={{ borderColor: `#ffffff22`, backgroundColor: "#00000080" }} />
          </div>
          <div className="col-span-2">
            <label className="text-sm text-white">E-mail (opcional)</label>
            <input name="email" value={form.email} onChange={handleChange} placeholder="voce@email.com"
                   className="mt-1 w-full rounded-xl bg-black/50 border px-3 py-2 outline-none focus:ring text-white"
                   style={{ borderColor: `#ffffff22` }} />
          </div>
          <div className="col-span-2">
            <label className="text-sm text-white">Qual seu principal objetivo?</label>
            <textarea name="objetivo" value={form.objetivo} onChange={handleChange} rows={3} placeholder="Ex.: emagrecimento, ganho de massa, postura, condicionamento..."
                      className="mt-1 w-full rounded-xl bg-black/50 border px-3 py-2 outline-none focus:ring text-white"
                      style={{ borderColor: `#ffffff22` }} />
          </div>
          <div className="col-span-2 flex items-start gap-2">
            <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} className="mt-1" />
            <p className="text-xs opacity-80 text-white">
              Concordo em receber contato sobre a lista de espera e sobre o Método Steel Shape. Seus dados serão usados somente para este fim.
            </p>
          </div>
          <div className="col-span-2 flex flex-wrap items-center gap-3">
            <button disabled={!valid || submitting} className="rounded-xl px-5 py-3 font-semibold disabled:opacity-60" style={{ backgroundColor: BRAND.gold, color: BRAND.black }}>
              {submitting ? "Enviando..." : "Entrar na lista de espera"}
            </button>
            <span className="text-xs opacity-70 text-white">Resposta automática via WhatsApp + registro local para exportar.</span>
          </div>
        </form>

        <div className="mt-6 p-4 rounded-2xl border" style={{ borderColor: `#ffffff22`, background: `linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.01))` }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-white">Contatos capturados nesta sessão</p>
              <p className="text-xs opacity-70 text-white">Ao publicar, você também pode receber cada contato direto no seu WhatsApp.</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={copyCSV} className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ backgroundColor: `#61b1e233`, color: '#fff', border: '1px solid #61b1e266' }}>Copiar CSV</button>
              <button onClick={downloadCSV} className="rounded-xl px-3 py-2 text-sm font-semibold" style={{ backgroundColor: `#dd93bd33`, color: '#fff', border: '1px solid #dd93bd66' }}>Baixar CSV</button>
            </div>
          </div>
          <div className="mt-3 overflow-auto max-h-60">
            <table className="w-full text-sm text-white">
              <thead className="sticky top-0" style={{ backgroundColor: "#111" }}>
                <tr>
                  <th className="text-left p-2">Data</th>
                  <th className="text-left p-2">Nome</th>
                  <th className="text-left p-2">Telefone</th>
                  <th className="text-left p-2">E-mail</th>
                  <th className="text-left p-2">Objetivo</th>
                </tr>
              </thead>
              <tbody>
                {saved.length === 0 ? (
                  <tr><td className="p-2 opacity-70" colSpan={5}>Nenhum contato nesta sessão ainda.</td></tr>
                ) : (
                  saved.map((r, i) => (
                    <tr key={i} className="border-t" style={{ borderColor: `#ffffff10` }}>
                      <td className="p-2">{new Date(r.data).toLocaleString()}</td>
                      <td className="p-2">{r.nome}</td>
                      <td className="p-2">{r.telefone}</td>
                      <td className="p-2">{r.email}</td>
                      <td className="p-2">{r.objetivo}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section className="py-16">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-6 text-white">Perguntas rápidas</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl p-5 border" style={{ borderColor: `#ffffff22` }}>
            <p className="font-bold" style={{ color: BRAND.gold }}>Quando abrem novas vagas?</p>
            <p className="text-sm mt-1 opacity-85 text-white">Neste momento não há vagas. A lista de espera é a forma mais rápida de ser avisado(a) quando abrirmos novas turmas/horários.</p>
          </div>
          <div className="rounded-2xl p-5 border" style={{ borderColor: `#ffffff22` }}>
            <p className="font-bold" style={{ color: BRAND.gold }}>Quais são os valores?</p>
            <p className="text-sm mt-1 opacity-85 text-white">Planos a partir de <b>R$ 80,00 mensais</b>. Detalhamos de acordo com o nível de personalização necessário.</p>
          </div>
          <div className="rounded-2xl p-5 border" style={{ borderColor: `#ffffff22` }}>
            <p className="font-bold" style={{ color: BRAND.gold }}>Atendimento 100% online?</p>
            <p className="text-sm mt-1 opacity-85 text-white">Trabalhamos com acompanhamento online premium e, quando aplicável, orientações para treinos presenciais.</p>
          </div>
          <div className="rounded-2xl p-5 border" style={{ borderColor: `#ffffff22` }}>
            <p className="font-bold" style={{ color: BRAND.gold }}>E se eu mudar de objetivo?</p>
            <p className="text-sm mt-1 opacity-85 text-white">Sem problema: reavaliamos e ajustamos o plano para manter sua evolução com segurança.</p>
          </div>
        </div>
      </Section>

      <footer className="py-10 border-t" style={{ borderColor: `#ffffff10` }}>
        <Section className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs opacity-70 text-white">© {new Date().getFullYear()} Steel Shape Personal — Todos os direitos reservados.</p>
          <p className="text-xs opacity-70 text-white">Cores de marca: cinza, dourado, rosa e branco.</p>
        </Section>
      </footer>
    </div>
  )
}
