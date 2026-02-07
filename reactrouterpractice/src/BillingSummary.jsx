function BillingSummary({ billingData }) {
  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Billing Summary</h2>
      {billingData && (
        <div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Product Name:</strong> {billingData.productName}
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Quantity:</strong> {billingData.quantity}
          </div>
          <div style={{ marginBottom: '10px' }}>
            <strong>Price:</strong> {billingData.price.toFixed(2)}
          </div>
          <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '2px solid #007bff' }}>
            <strong>Total Price:</strong> {billingData.totalPrice.toFixed(2)}
          </div>
        </div>
      )}
    </div>
  );
}

export default BillingSummary;