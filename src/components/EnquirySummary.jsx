import { useDispatch } from 'react-redux'
import { clearEnquiry } from '../features/enquiry/enquirySlice'

function EnquirySummary({ details }) {
  const dispatch = useDispatch()
  const submittedDate = new Intl.DateTimeFormat('en-AU', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(details.submittedAt))

  function startNewEnquiry() {
    dispatch(clearEnquiry())
  }

  return (
    <article className="summary">
      <div>
        <p className="eyebrow">Submitted successfully</p>
        <h2>Thank you, {details.firstName}</h2>
        <p>Here is the information we received.</p>
      </div>

      <dl>
        <div>
          <dt>Name</dt>
          <dd>
            {details.firstName} {details.lastName}
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{details.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{details.phone}</dd>
        </div>
        <div>
          <dt>Enquiry type</dt>
          <dd>{details.enquiryType}</dd>
        </div>
        <div>
          <dt>Message</dt>
          <dd>{details.message}</dd>
        </div>
        <div>
          <dt>Submitted</dt>
          <dd>{submittedDate}</dd>
        </div>
      </dl>

      <div>
        <button className="secondary-button" type="button" onClick={startNewEnquiry}>
          Start a new enquiry
        </button>
      </div>
    </article>
  )
}

export default EnquirySummary
