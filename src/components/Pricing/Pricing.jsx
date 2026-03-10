import './Pricing.css';

function Pricing() {
  const pricingPlans = [
    {
      name: 'Starter',
      price: '$9',
      features: ['Basic Analytics', 'Email Support', '10 Projects'],
    },
    {
      name: 'Pro',
      price: '$29',
      popular: true,
      features: [
        'Advanced Analytics',
        'Priority Support',
        'Unlimited Projects',
      ],
    },
    {
      name: 'Enterprise',
      price: '$99',
      features: ['Custom Solutions', 'Dedicated Support', 'Unlimited Users'],
    },
  ];

  return (
    <section className="pricing">
      <h2 className="pricing-title">Simple Pricing</h2>

      <div className="pricing-container">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card ${plan.popular ? 'popular' : ''}`}
          >
            {plan.popular && <span className="badge">Most Popular</span>}

            <h3>{plan.name}</h3>
            <h1>{plan.price}/mo</h1>

            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <button className="pricing-btn">Choose Plan</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;
