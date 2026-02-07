import { useState } from 'react'
import ProductDetailsForm from './ProductDetailsForm'
import BillingSummary from './BillingSummary'
import './App.css'

function App() {
  const [billingData, setBillingData] = useState(null)

  const handleCalculate = (data) => {
    setBillingData(data)
  }

  const handleReset = () => {
    setBillingData(null)
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Product Billing System</h1>
      <ProductDetailsForm onCalculate={handleCalculate} onReset={handleReset} />
      {billingData && <BillingSummary billingData={billingData} />}
    </div>
  )
}

export default App
