import React, { Suspense } from 'react';

// Lazy load the components
const ProductDetails = React.lazy(() => import('./components/ProductDetails'));
const ProductReviews = React.lazy(() => import('./components/ProductReviews'));
const ProductSuggestions = React.lazy(() => import('./components/ProductSuggestions'));

function App() {
  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">E-Commerce Product Page</h1>

      {/* Product Details Section */}
      <section className="mb-8">
        <Suspense fallback={<div>Loading product details...</div>}>
          <ProductDetails />
        </Suspense>
      </section>

      {/* Product Reviews Section */}
      <section className="mb-8">
        <Suspense fallback={<div>Loading reviews...</div>}>
          <ProductReviews />
        </Suspense>
      </section>

      {/* Product Suggestions Section */}
      <section>
        <Suspense fallback={<div>Loading suggestions...</div>}>
          <ProductSuggestions />
        </Suspense>
      </section>
    </div>
  );
}

export default App;