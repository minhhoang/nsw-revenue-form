import { useSelector } from 'react-redux'
import EnquiryForm from './components/EnquiryForm'
import EnquirySummary from './components/EnquirySummary'
import './App.css'

function App() {
  const { submitted, details } = useSelector((state) => state.enquiry)

  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">Revenue NSW</p>
        <h1>Customer enquiry form</h1>
        <p>
          Send us your details and enquiry. <br/>We will get back to you within 5 business days.
        </p>
      </section>

      <section className="workspace" aria-live="polite">
        {submitted ? <EnquirySummary details={details} /> : <EnquiryForm />}
      </section>
    </main>
  )
}

export default App
