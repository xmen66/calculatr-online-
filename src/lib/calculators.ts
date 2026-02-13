import { LucideIcon, TrendingUp, DollarSign, ShoppingCart, Briefcase, BarChart4, Building2, Calculator, Mail } from 'lucide-react';

export interface CalculatorData {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  icon: LucideIcon;
  featured?: boolean;
  inputs: {
    label: string;
    key: string;
    type: 'number' | 'percentage' | 'currency';
    defaultValue: number;
    help?: string;
  }[];
  outputs: {
    label: string;
    key: string;
    type: 'number' | 'percentage' | 'currency';
    formula: (inputs: Record<string, number>) => number;
  }[];
  content: {
    title: string;
    introduction: string;
    formula: string;
    example: string;
    tips: string[];
    faq: { q: string; a: string }[];
  };
}

export const CATEGORIES = [
  { name: 'Core Business', slug: 'core-business', icon: TrendingUp },
  { name: 'SaaS & Metrics', slug: 'saas-metrics', icon: Calculator },
  { name: 'Ecommerce', slug: 'ecommerce', icon: ShoppingCart },
  { name: 'Freelancer & Agency', slug: 'freelancer-agency', icon: Briefcase },
  { name: 'Marketing & Sales', slug: 'marketing-sales', icon: BarChart4 },
  { name: 'Small Business Finance', slug: 'business-finance', icon: Building2 },
];

export const CALCULATORS: CalculatorData[] = [
  {
    id: 'profit-margin',
    name: 'Profit Margin Calculator',
    slug: 'profit-margin-calculator',
    category: 'core-business',
    icon: DollarSign,
    featured: true,
    description: 'Calculate net profit margin based on cost and selling price with advanced scenario analysis.',
    inputs: [
      { label: 'Cost Price', key: 'cost', type: 'currency', defaultValue: 100 },
      { label: 'Selling Price', key: 'price', type: 'currency', defaultValue: 150 },
      { label: 'Operating Expenses', key: 'opex', type: 'currency', defaultValue: 0 },
      { label: 'Sales Tax (%)', key: 'tax', type: 'percentage', defaultValue: 0 },
      { label: 'Return Rate (%)', key: 'returns', type: 'percentage', defaultValue: 0 },
    ],
    outputs: [
      { label: 'Net Profit', key: 'net_profit', type: 'currency', formula: (v) => ((v.price * (1 - v.returns/100)) - v.cost - v.opex) * (1 - (v.tax/100)) },
      { label: 'Net Profit Margin', key: 'margin', type: 'percentage', formula: (v) => {
        const net = ((v.price * (1 - v.returns/100)) - v.cost - v.opex) * (1 - (v.tax/100));
        const rev = v.price * (1 - v.returns/100);
        return rev > 0 ? (net / rev) * 100 : 0;
      }},
    ],
    content: {
      title: 'Advanced Profit Margin Calculator',
      introduction: 'Understanding your profit margin is crucial for any business owner. Our pro calculator includes operating expenses and return rate impact.',
      formula: 'Net Profit Margin = ((Revenue * (1 - Returns%) - COGS - OpEx) * (1 - Tax%)) / Adjusted Revenue',
      example: 'Product cost $100, sell for $150, OpEx $10, 5% returns. Your real margin is calculated on adjusted revenue.',
      tips: ['Monitor margins regularly.', 'Include all hidden costs in OpEx.', 'Compare margins across product lines.'],
      faq: [{ q: 'Gross vs Net Margin?', a: 'Gross margin only subtracts direct costs; Net margin subtracts everything.' }]
    }
  },
  {
    id: 'break-even',
    name: 'Break-even Calculator',
    slug: 'break-even-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Determine the sales volume needed to cover all your costs.',
    inputs: [
      { label: 'Fixed Costs', key: 'fixed', type: 'currency', defaultValue: 5000 },
      { label: 'Selling Price per Unit', key: 'price', type: 'currency', defaultValue: 50 },
      { label: 'Variable Cost per Unit', key: 'variable', type: 'currency', defaultValue: 20 },
    ],
    outputs: [
      { label: 'Units to Break Even', key: 'units', type: 'number', formula: (v) => (v.price - v.variable) > 0 ? v.fixed / (v.price - v.variable) : 0 },
      { label: 'Revenue to Break Even', key: 'revenue', type: 'currency', formula: (v) => (v.price - v.variable) > 0 ? (v.fixed / (v.price - v.variable)) * v.price : 0 },
    ],
    content: { title: 'Break-even Analysis Pro', introduction: 'Know exactly when your business starts making money.', formula: 'Break-even Units = Fixed Costs / (Price - Variable Cost)', example: 'Fixed costs $5000, price $50, variable $20. Break-even = $5000 / $30 = 167 units.', tips: ['Lower your fixed costs to break even faster.'], faq: [{ q: 'What is contribution margin?', a: 'Price minus variable cost.' }] }
  },
  {
    id: 'markup-vs-margin',
    name: 'Markup vs Margin Calculator',
    slug: 'markup-margin-calculator',
    category: 'core-business',
    icon: DollarSign,
    description: 'Instantly see the difference between markup and profit margin.',
    inputs: [
      { label: 'Cost', key: 'cost', type: 'currency', defaultValue: 100 },
      { label: 'Markup (%)', key: 'markup', type: 'percentage', defaultValue: 50 },
    ],
    outputs: [
      { label: 'Selling Price', key: 'price', type: 'currency', formula: (v) => v.cost * (1 + v.markup / 100) },
      { label: 'Profit Margin', key: 'margin', type: 'percentage', formula: (v) => (v.cost * (v.markup / 100) / (v.cost * (1 + v.markup / 100))) * 100 },
    ],
    content: {
      title: 'Markup vs Margin Pro',
      introduction: 'Avoid confusion between markup and margin.',
      formula: 'Markup = (Price - Cost) / Cost | Margin = (Price - Cost) / Price',
      example: 'Cost $100 with 50% markup = $150 price. Margin is 33.3%.',
      tips: ['Retailers often talk in margins.', 'Manufacturers often talk in markups.'],
      faq: [{ q: 'Which is higher?', a: 'Markup percentage is always higher than margin percentage.' }]
    }
  },
  {
    id: 'cogs-calculator',
    name: 'Cost of Goods Sold Calculator',
    slug: 'cogs-calculator',
    category: 'core-business',
    icon: ShoppingCart,
    description: 'Calculate COGS to find your gross profit accurately.',
    inputs: [
      { label: 'Beginning Inventory', key: 'start', type: 'currency', defaultValue: 10000 },
      { label: 'Purchases', key: 'purch', type: 'currency', defaultValue: 5000 },
      { label: 'Direct Labor', key: 'labor', type: 'currency', defaultValue: 2000 },
      { label: 'Ending Inventory', key: 'end', type: 'currency', defaultValue: 8000 },
    ],
    outputs: [
      { label: 'COGS', key: 'cogs', type: 'currency', formula: (v) => v.start + v.purch + v.labor - v.end },
    ],
    content: { title: 'COGS Pro Calculator', introduction: 'Essential for tracking product profitability.', formula: 'COGS = Start + Purchases + Labor - End', example: '$10k + $5k + $2k - $8k = $9k.', tips: ['Include all direct costs.'], faq: [{ q: 'What is COGS?', a: 'Direct costs of goods sold.' }] }
  },
  {
    id: 'gross-profit',
    name: 'Gross Profit Calculator',
    slug: 'gross-profit-calculator',
    category: 'core-business',
    icon: DollarSign,
    description: 'Calculate gross profit and margin instantly.',
    inputs: [
      { label: 'Revenue', key: 'rev', type: 'currency', defaultValue: 10000 },
      { label: 'COGS', key: 'cogs', type: 'currency', defaultValue: 6000 },
    ],
    outputs: [
      { label: 'Gross Profit', key: 'profit', type: 'currency', formula: (v) => v.rev - v.cogs },
      { label: 'Gross Margin', key: 'margin', type: 'percentage', formula: (v) => v.rev > 0 ? ((v.rev - v.cogs) / v.rev) * 100 : 0 },
    ],
    content: { title: 'Gross Profit Pro', introduction: 'The first step in analyzing business health.', formula: 'GP = Revenue - COGS', example: '$10k - $6k = $4k.', tips: ['Aim for industry standard margins.'], faq: [{ q: 'Gross vs Net?', a: 'Gross is before overhead.' }] }
  },
  {
    id: 'net-profit',
    name: 'Net Profit Calculator',
    slug: 'net-profit-calculator',
    category: 'core-business',
    icon: DollarSign,
    description: 'Calculate your actual bottom-line profit after all expenses.',
    inputs: [
      { label: 'Revenue', key: 'rev', type: 'currency', defaultValue: 10000 },
      { label: 'COGS', key: 'cogs', type: 'currency', defaultValue: 4000 },
      { label: 'Operating Expenses', key: 'opex', type: 'currency', defaultValue: 3000 },
      { label: 'Taxes', key: 'taxes', type: 'currency', defaultValue: 500 },
    ],
    outputs: [
      { label: 'Net Profit', key: 'profit', type: 'currency', formula: (v) => v.rev - v.cogs - v.opex - v.taxes },
      { label: 'Net Margin', key: 'margin', type: 'percentage', formula: (v) => v.rev > 0 ? ((v.rev - v.cogs - v.opex - v.taxes) / v.rev) * 100 : 0 },
    ],
    content: { title: 'Net Profit Pro', introduction: 'What you actually take home.', formula: 'Net = Revenue - Total Expenses', example: '$10k - $7.5k = $2.5k.', tips: ['Track this monthly.'], faq: [{ q: 'Why track net profit?', a: 'It shows true sustainability.' }] }
  },
  {
    id: 'operating-profit',
    name: 'Operating Profit Calculator',
    slug: 'operating-profit-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Focus on earnings from core business operations.',
    inputs: [
      { label: 'Revenue', key: 'rev', type: 'currency', defaultValue: 10000 },
      { label: 'COGS', key: 'cogs', type: 'currency', defaultValue: 4000 },
      { label: 'OpEx', key: 'opex', type: 'currency', defaultValue: 2000 },
    ],
    outputs: [
      { label: 'Operating Profit (EBIT)', key: 'ebit', type: 'currency', formula: (v) => v.rev - v.cogs - v.opex },
      { label: 'Operating Margin', key: 'margin', type: 'percentage', formula: (v) => v.rev > 0 ? ((v.rev - v.cogs - v.opex) / v.rev) * 100 : 0 },
    ],
    content: { title: 'Operating Profit Pro', introduction: 'Measure operational efficiency.', formula: 'EBIT = Revenue - COGS - OpEx', example: '$10k - $4k - $2k = $4k.', tips: ['Exclude interest and taxes.'], faq: [{ q: 'EBIT meaning?', a: 'Earnings Before Interest and Taxes.' }] }
  },
  {
    id: 'contribution-margin',
    name: 'Contribution Margin Calculator',
    slug: 'contribution-margin-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Calculate how much revenue exceeds variable costs.',
    inputs: [
      { label: 'Revenue', key: 'rev', type: 'currency', defaultValue: 1000 },
      { label: 'Variable Costs', key: 'vc', type: 'currency', defaultValue: 600 },
    ],
    outputs: [
      { label: 'Contribution Margin', key: 'cm', type: 'currency', formula: (v) => v.rev - v.vc },
      { label: 'CM Ratio', key: 'ratio', type: 'percentage', formula: (v) => v.rev > 0 ? ((v.rev - v.vc) / v.rev) * 100 : 0 },
    ],
    content: { title: 'Contribution Margin Pro', introduction: 'Analyze product profitability.', formula: 'CM = Rev - VC', example: '$1000 - $600 = $400.', tips: ['Higher ratio helps cover fixed costs.'], faq: [{ q: 'Why use CM?', a: 'To decide on pricing.' }] }
  },
  {
    id: 'unit-economics',
    name: 'Unit Economics Calculator',
    slug: 'unit-economics-calculator',
    category: 'core-business',
    icon: Calculator,
    description: 'Analyze profitability on a per-unit basis.',
    inputs: [
      { label: 'Selling Price', key: 'price', type: 'currency', defaultValue: 100 },
      { label: 'COGS per Unit', key: 'cost', type: 'currency', defaultValue: 40 },
      { label: 'CAC per Unit', key: 'cac', type: 'currency', defaultValue: 20 },
    ],
    outputs: [
      { label: 'Profit per Unit', key: 'profit', type: 'currency', formula: (v) => v.price - v.cost - v.cac },
      { label: 'ROI per Unit', key: 'roi', type: 'percentage', formula: (v) => (v.cost + v.cac) > 0 ? ((v.price - v.cost - v.cac) / (v.cost + v.cac)) * 100 : 0 },
    ],
    content: { title: 'Unit Economics Pro', introduction: 'The fundamentals of scaling.', formula: 'Profit = Price - (COGS + CAC)', example: '$100 - $60 = $40.', tips: ['Scale only when unit economics are positive.'], faq: [{ q: 'Scale risk?', a: 'Scaling negative unit economics leads to faster failure.' }] }
  },
  {
    id: 'pricing-strategy',
    name: 'Pricing Strategy Calculator',
    slug: 'pricing-strategy-calculator',
    category: 'core-business',
    icon: DollarSign,
    description: 'Model different pricing scenarios for your products.',
    inputs: [
      { label: 'Cost of Good', key: 'cost', type: 'currency', defaultValue: 50 },
      { label: 'Desired Margin (%)', key: 'margin', type: 'percentage', defaultValue: 50 },
    ],
    outputs: [
      { label: 'Suggested Price', key: 'price', type: 'currency', formula: (v) => v.margin < 100 ? v.cost / (1 - v.margin/100) : 0 },
      { label: 'Markup Amount', key: 'markup', type: 'currency', formula: (v) => v.margin < 100 ? (v.cost / (1 - v.margin/100)) - v.cost : 0 },
    ],
    content: { title: 'Pricing Strategy Pro', introduction: 'Find the sweet spot for your market.', formula: 'Price = Cost / (1 - Margin%)', example: '$50 cost for 50% margin = $100 price.', tips: ['Test psychological price points like $99.'], faq: [{ q: 'Value vs Cost pricing?', a: 'Value-based is usually more profitable.' }] }
  },
  {
    id: 'mrr-calculator',
    name: 'MRR Calculator',
    slug: 'mrr-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    featured: true,
    description: 'Track your Monthly Recurring Revenue.',
    inputs: [
      { label: 'Total Customers', key: 'cust', type: 'number', defaultValue: 100 },
      { label: 'ARPU', key: 'arpu', type: 'currency', defaultValue: 50 },
    ],
    outputs: [
      { label: 'Total MRR', key: 'mrr', type: 'currency', formula: (v) => v.cust * v.arpu },
    ],
    content: { title: 'MRR Pro Calculator', introduction: 'The heart of SaaS metrics.', formula: 'MRR = Customers * ARPU', example: '100 * $50 = $5000.', tips: ['Focus on expansion MRR.'], faq: [{ q: 'What is ARPU?', a: 'Average Revenue Per User.' }] }
  },
  {
    id: 'arr-calculator',
    name: 'ARR Calculator',
    slug: 'arr-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Convert your MRR to Annual Recurring Revenue.',
    inputs: [{ label: 'Current MRR', key: 'mrr', type: 'currency', defaultValue: 5000 }],
    outputs: [{ label: 'Total ARR', key: 'arr', type: 'currency', formula: (v) => v.mrr * 12 }],
    content: { title: 'ARR Pro Calculator', introduction: 'Yearly vision of your SaaS.', formula: 'ARR = MRR * 12', example: '$5k MRR = $60k ARR.', tips: ['Use for valuation multiples.'], faq: [{ q: 'ARR importance?', a: 'Key for investor discussions.' }] }
  },
  {
    id: 'clv-calculator',
    name: 'Customer Lifetime Value (CLV)',
    slug: 'clv-calculator',
    category: 'saas-metrics',
    icon: Calculator,
    featured: true,
    description: 'Predict total revenue per customer.',
    inputs: [
      { label: 'Monthly ARPU', key: 'arpu', type: 'currency', defaultValue: 50 },
      { label: 'Churn Rate (%)', key: 'churn', type: 'percentage', defaultValue: 5 },
    ],
    outputs: [
      { label: 'Customer Lifetime Value', key: 'clv', type: 'currency', formula: (v) => v.churn > 0 ? v.arpu / (v.churn/100) : 0 },
    ],
    content: { title: 'CLV Pro Calculator', introduction: 'Understand long-term value.', formula: 'CLV = ARPU / Churn Rate', example: '$50 / 0.05 = $1000.', tips: ['Lower churn to skyrocket CLV.'], faq: [{ q: 'Why churn?', a: 'Churn limits the lifespan.' }] }
  },
  {
    id: 'cac-calculator',
    name: 'CAC Calculator',
    slug: 'cac-calculator',
    category: 'saas-metrics',
    icon: BarChart4,
    description: 'Calculate Customer Acquisition Cost.',
    inputs: [
      { label: 'S&M Spend', key: 'spend', type: 'currency', defaultValue: 5000 },
      { label: 'New Customers', key: 'cust', type: 'number', defaultValue: 100 },
    ],
    outputs: [
      { label: 'CAC', key: 'cac', type: 'currency', formula: (v) => v.cust > 0 ? v.spend / v.cust : 0 },
    ],
    content: { title: 'CAC Pro Calculator', introduction: 'Measure growth efficiency.', formula: 'CAC = Spend / New Customers', example: '$5000 / 100 = $50.', tips: ['Include salaries in spend.'], faq: [{ q: 'CAC target?', a: 'Should be 1/3 of LTV.' }] }
  },
  {
    id: 'shopify-profit',
    name: 'Shopify Profit Calculator',
    slug: 'shopify-profit-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Calculate Shopify net profit after fees.',
    inputs: [
      { label: 'Selling Price', key: 'price', type: 'currency', defaultValue: 50 },
      { label: 'COGS', key: 'cost', type: 'currency', defaultValue: 20 },
      { label: 'Ship Cost', key: 'ship', type: 'currency', defaultValue: 10 },
      { label: 'Ad Spend', key: 'ad', type: 'currency', defaultValue: 5 },
    ],
    outputs: [
      { label: 'Net Profit', key: 'profit', type: 'currency', formula: (v) => v.price - v.cost - v.ship - v.ad - (v.price * 0.029 + 0.3) },
    ],
    content: { title: 'Shopify Pro Calculator', introduction: 'Know your true store profit.', formula: 'Net = Rev - COGS - Ship - Ad - Fees', example: '$50 sale ≈ $13.25 profit.', tips: ['Monitor your ad CPA closely.'], faq: [{ q: 'Shopify fees?', a: 'Standard 2.9% + 30c.' }] }
  },
  {
    id: 'amazon-fba',
    name: 'Amazon FBA Profit Calculator',
    slug: 'amazon-fba-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    featured: true,
    description: 'Calculate FBA profit after Amazon fees.',
    inputs: [
      { label: 'Sale Price', key: 'price', type: 'currency', defaultValue: 30 },
      { label: 'Landed Cost', key: 'cost', type: 'currency', defaultValue: 10 },
      { label: 'FBA Fee', key: 'fba', type: 'currency', defaultValue: 5 },
    ],
    outputs: [
      { label: 'Net Profit', key: 'profit', type: 'currency', formula: (v) => v.price - v.cost - v.fba - (v.price * 0.15) },
    ],
    content: { title: 'Amazon FBA Pro', introduction: 'Calculate referral and storage fees.', formula: 'Net = Price - Cost - FBA - Ref', example: '$30 sale ≈ $10.50 profit.', tips: ['Referral fee is usually 15%.'], faq: [{ q: 'Fulfillment fee?', a: 'Based on weight and size.' }] }
  },
  {
    id: 'freelancer-hourly-rate',
    name: 'Freelancer Hourly Rate Calculator',
    slug: 'freelancer-hourly-rate-calculator',
    category: 'freelancer-agency',
    icon: Briefcase,
    description: 'What you should charge per hour.',
    inputs: [
      { label: 'Desired Salary', key: 's', type: 'currency', defaultValue: 80000 },
      { label: 'Expenses', key: 'e', type: 'currency', defaultValue: 15000 },
      { label: 'Billable Hours/Week', key: 'h', type: 'number', defaultValue: 25 },
    ],
    outputs: [{ label: 'Hourly Rate', key: 'r', type: 'currency', formula: (v) => (v.s + v.e) / (v.h * 48) }],
    content: { title: 'Freelance Rate Pro', introduction: 'Price for a sustainable life.', formula: 'Rate = (Salary + Exp) / Hours', example: '$75/hr target.', tips: ['Account for non-billable time.'], faq: [{ q: 'Billable hours?', a: 'Hours spent on client work.' }] }
  },
  {
    id: 'conversion-rate',
    name: 'Conversion Rate Calculator',
    slug: 'conversion-rate-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Measure website efficiency.',
    inputs: [{ label: 'Visitors', key: 'v', type: 'number', defaultValue: 1000 }, { label: 'Sales', key: 's', type: 'number', defaultValue: 20 }],
    outputs: [{ label: 'Rate', key: 'r', type: 'percentage', formula: (v) => v.v > 0 ? (v.s / v.v) * 100 : 0 }],
    content: { title: 'Conv Pro', introduction: 'Foundation of growth.', formula: 'Rate = S / V', example: '2% conversion.', tips: ['Improve site speed for better rates.'], faq: [{ q: 'Good rate?', a: '2-5% for Ecom.' }] }
  },
  {
    id: 'business-loan-payment',
    name: 'Business Loan Payment Calculator',
    slug: 'business-loan-payment-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Estimate monthly loan costs.',
    inputs: [{ label: 'Loan', key: 'l', type: 'currency', defaultValue: 50000 }, { label: 'Rate (%)', key: 'r', type: 'percentage', defaultValue: 8 }, { label: 'Years', key: 'y', type: 'number', defaultValue: 5 }],
    outputs: [{ label: 'Monthly', key: 'm', type: 'currency', formula: (v) => {
      const r = v.r / 100 / 12;
      const n = v.y * 12;
      return r > 0 ? (v.l * r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1) : v.l / n;
    }}],
    content: { title: 'Loan Pro', introduction: 'Plan your debt.', formula: 'PMT logic.', example: '$1013/mo.', tips: ['Consider total interest cost.'], faq: [{ q: 'Can I pay early?', a: 'Check for penalties.' }] }
  },
  {
    id: 'expansion-revenue',
    name: 'Expansion Revenue Calculator',
    slug: 'expansion-revenue-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Track growth from existing customers.',
    inputs: [
      { label: 'Existing MRR', key: 'base', type: 'currency', defaultValue: 5000 },
      { label: 'Upsells/Upgrades', key: 'upsell', type: 'currency', defaultValue: 1000 },
    ],
    outputs: [
      { label: 'Expansion Rate', key: 'rate', type: 'percentage', formula: (v) => v.base > 0 ? (v.upsell / v.base) * 100 : 0 },
    ],
    content: { title: 'Expansion Pro', introduction: 'Growth without new customers.', formula: 'Rate = Expansion / Base MRR', example: '$1k / $5k = 20%.', tips: ['Upsells are cheaper than new acquisitions.'], faq: [{ q: 'Why expansion?', a: 'Drives negative churn.' }] }
  },
  {
    id: 'saas-growth-rate',
    name: 'SaaS Growth Rate Calculator',
    slug: 'saas-growth-rate-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Calculate MoM revenue growth.',
    inputs: [
      { label: 'Prev Month MRR', key: 'prev', type: 'currency', defaultValue: 10000 },
      { label: 'Curr Month MRR', key: 'curr', type: 'currency', defaultValue: 11000 },
    ],
    outputs: [
      { label: 'Growth Rate', key: 'rate', type: 'percentage', formula: (v) => v.prev > 0 ? ((v.curr - v.prev) / v.prev) * 100 : 0 },
    ],
    content: { title: 'Growth Pro', introduction: 'Monitor your scaling speed.', formula: 'Growth = (Curr - Prev) / Prev', example: '10% MoM.', tips: ['Compound growth leads to massive scale.'], faq: [{ q: 'Good growth?', a: 'Early stage SaaS aim for 15-20% MoM.' }] }
  },
  {
    id: 'revenue-forecast-saas',
    name: 'Revenue Forecast SaaS',
    slug: 'revenue-forecast-saas',
    category: 'saas-metrics',
    icon: Calculator,
    description: 'Predict future revenue with growth and churn.',
    inputs: [
      { label: 'Current MRR', key: 'mrr', type: 'currency', defaultValue: 5000 },
      { label: 'Growth Rate (%)', key: 'growth', type: 'percentage', defaultValue: 10 },
      { label: 'Months', key: 'months', type: 'number', defaultValue: 12 },
    ],
    outputs: [
      { label: 'Future MRR', key: 'mrr_f', type: 'currency', formula: (v) => v.mrr * Math.pow(1 + v.growth/100, v.months) },
    ],
    content: { title: 'Forecast Pro', introduction: 'Plan your SaaS future.', formula: 'F = P * (1+r)^n', example: '$5k at 10% for 12mo = $15.6k.', tips: ['Use conservative growth numbers.'], faq: [{ q: 'Why forecast?', a: 'For hiring and budget planning.' }] }
  },
  {
    id: 'marketplace-fee-comparison',
    name: 'Marketplace Fee Comparison',
    slug: 'marketplace-fee-comparison',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Compare fees between Shopify, Amazon, Etsy, eBay.',
    inputs: [{ label: 'Price', key: 'p', type: 'currency', defaultValue: 100 }],
    outputs: [
      { label: 'Shopify Fee', key: 's', type: 'currency', formula: (v) => v.p * 0.029 + 0.3 },
      { label: 'Amazon Fee', key: 'a', type: 'currency', formula: (v) => v.p * 0.15 },
      { label: 'Etsy Fee', key: 'e', type: 'currency', formula: (v) => v.p * 0.065 + 0.2 },
    ],
    content: { title: 'Marketplace Comp Pro', introduction: 'Choose the best platform.', formula: 'Platform logic.', example: 'Amazon is most expensive but high traffic.', tips: ['Don\'t just look at fees; look at traffic.'], faq: [{ q: 'Lowest fee?', a: 'Shopify (own site).' }] }
  },
  {
    id: 'product-pricing-ecommerce',
    name: 'Product Pricing Ecommerce',
    slug: 'product-pricing-ecommerce',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Suggested price for high margins.',
    inputs: [{ label: 'Cost', key: 'c', type: 'currency', defaultValue: 20 }, { label: 'Margin', key: 'm', type: 'percentage', defaultValue: 60 }],
    outputs: [{ label: 'Price', key: 'p', type: 'currency', formula: (v) => v.m < 100 ? v.c / (1 - v.m/100) : 0 }],
    content: { title: 'Ecom Price Pro', introduction: 'Guarantee your margins.', formula: 'Price = Cost / (1-M)', example: '$20 / 0.4 = $50.', tips: ['Aim for 3x cost minimum.'], faq: [{ q: 'Why 3x?', a: 'Covers ads, fees, and returns.' }] }
  },
  {
    id: 'shipping-cost-business',
    name: 'Shipping Cost Calculator',
    slug: 'shipping-cost-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Analyze logistics impact.',
    inputs: [{ label: 'Item Price', key: 'p', type: 'currency', defaultValue: 50 }, { label: 'Ship Cost', key: 's', type: 'currency', defaultValue: 10 }],
    outputs: [{ label: 'Profit Impact', key: 'i', type: 'percentage', formula: (v) => v.p > 0 ? (v.s / v.p) * 100 : 0 }],
    content: { title: 'Shipping Pro', introduction: 'Logistics impact on profit.', formula: 'Impact = S / P', example: '$10/$50 = 20%.', tips: ['Optimize packaging weight.'], faq: [{ q: 'Free ship?', a: 'Build it into the price.' }] }
  },
  {
    id: 'invoice-late-fee',
    name: 'Invoice Late Fee Calculator',
    slug: 'invoice-late-fee-calculator',
    category: 'freelancer-agency',
    icon: Briefcase,
    description: 'Calculate interest on overdue payments.',
    inputs: [{ label: 'Amount', key: 'a', type: 'currency', defaultValue: 1000 }, { label: 'Days Late', key: 'd', type: 'number', defaultValue: 30 }],
    outputs: [{ label: 'Late Fee', key: 'f', type: 'currency', formula: (v) => (v.a * 0.10 / 365) * v.d }],
    content: { title: 'Late Fee Pro', introduction: 'Get paid for waiting.', formula: 'Fee = (A * 10% / 365) * D', example: '30 days late on $1k = $8.22.', tips: ['State fee in contract.'], faq: [{ q: 'Legal interest?', a: 'Varies by state.' }] }
  },
  {
    id: 'retainer-pricing',
    name: 'Retainer Pricing Calculator',
    slug: 'retainer-pricing-calculator',
    category: 'freelancer-agency',
    icon: Briefcase,
    description: 'Model recurring service income.',
    inputs: [{ label: 'Hours', key: 'h', type: 'number', defaultValue: 10 }, { label: 'Rate', key: 'r', type: 'currency', defaultValue: 100 }],
    outputs: [{ label: 'Monthly Fee', key: 'f', type: 'currency', formula: (v) => v.h * v.r * 0.9 }],
    content: { title: 'Retainer Pro', introduction: 'Secure recurring revenue.', formula: 'Fee = H * R * 0.9', example: '10hr at $100 = $900/mo.', tips: ['Offer a 10% discount for retainer.'], faq: [{ q: 'Why discount?', a: 'For income stability.' }] }
  },
  {
    id: 'proposal-pricing',
    name: 'Proposal Pricing Calculator',
    slug: 'proposal-pricing-calculator',
    category: 'freelancer-agency',
    icon: Briefcase,
    description: 'Price bundles for proposals.',
    inputs: [{ label: 'Core', key: 'c', type: 'currency', defaultValue: 1000 }, { label: 'Add-on', key: 'a', type: 'currency', defaultValue: 500 }],
    outputs: [{ label: 'Total Value', key: 'v', type: 'currency', formula: (v) => v.c + v.a }],
    content: { title: 'Proposal Pro', introduction: 'Maximize deal size.', formula: 'Total = Core + Add-ons', example: '$1500 total.', tips: ['Always offer options.'], faq: [{ q: 'Tiered pricing?', a: 'Yes, 3 tiers is best.' }] }
  },
  {
    id: 'service-package-pricing',
    name: 'Service Package Pricing',
    slug: 'service-package-pricing',
    category: 'freelancer-agency',
    icon: Briefcase,
    description: 'Productize your service.',
    inputs: [{ label: 'Cost', key: 'c', type: 'currency', defaultValue: 500 }, { label: 'Target Profit', key: 'p', type: 'currency', defaultValue: 500 }],
    outputs: [{ label: 'Package Price', key: 'v', type: 'currency', formula: (v) => v.c + v.p }],
    content: { title: 'Package Pro', introduction: 'Scale your skills.', formula: 'Price = Cost + Profit', example: '$1000 package.', tips: ['Limit the scope strictly.'], faq: [{ q: 'Productization?', a: 'Selling services like products.' }] }
  },
  {
    id: 'customer-retention-rate',
    name: 'Customer Retention Rate Calculator',
    slug: 'customer-retention-rate-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Calculate CRR percentage.',
    inputs: [{ label: 'Start Customers', key: 's', type: 'number', defaultValue: 500 }, { label: 'End Customers', key: 'e', type: 'number', defaultValue: 520 }, { label: 'New Customers', key: 'n', type: 'number', defaultValue: 50 }],
    outputs: [{ label: 'CRR', key: 'r', type: 'percentage', formula: (v) => v.s > 0 ? ((v.e - v.n) / v.s) * 100 : 0 }],
    content: { title: 'Retention Pro', introduction: 'Key to growth.', formula: 'CRR = (E - N) / S', example: '94% retention.', tips: ['Keep CRR above 90%.'], faq: [{ q: 'CRR meaning?', a: 'Customer Retention Rate.' }] }
  },
  {
    id: 'funnel-conversion',
    name: 'Funnel Conversion Calculator',
    slug: 'funnel-conversion-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Track multi-step conversion.',
    inputs: [{ label: 'Leads', key: 'l', type: 'number', defaultValue: 1000 }, { label: 'MQL', key: 'm', type: 'number', defaultValue: 100 }, { label: 'Sale', key: 's', type: 'number', defaultValue: 10 }],
    outputs: [{ label: 'Overall', key: 'o', type: 'percentage', formula: (v) => v.l > 0 ? (v.s / v.l) * 100 : 0 }],
    content: { title: 'Funnel Pro', introduction: 'Find leaks in sales.', formula: 'Rate = Output / Input', example: '1% overall.', tips: ['Optimize the biggest drop-off.'], faq: [{ q: 'What is MQL?', a: 'Marketing Qualified Lead.' }] }
  },
  {
    id: 'sales-velocity',
    name: 'Sales Velocity Calculator',
    slug: 'sales-velocity-calculator',
    category: 'marketing-sales',
    icon: TrendingUp,
    description: 'How fast you make money.',
    inputs: [{ label: 'Opps', key: 'o', type: 'number', defaultValue: 50 }, { label: 'Deal Size', key: 's', type: 'currency', defaultValue: 1000 }, { label: 'Win Rate (%)', key: 'w', type: 'percentage', defaultValue: 20 }, { label: 'Cycle (Days)', key: 'c', type: 'number', defaultValue: 30 }],
    outputs: [{ label: 'Velocity', key: 'v', type: 'currency', formula: (v) => v.c > 0 ? (v.o * v.s * (v.w / 100)) / v.c : 0 }],
    content: { title: 'Velocity Pro', introduction: 'The speed of sales.', formula: 'V = (O * S * W) / C', example: '$333/day velocity.', tips: ['Shorten cycle to boost velocity.'], faq: [{ q: 'Why track?', a: 'Predicts future revenue.' }] }
  },
  {
    id: 'working-capital',
    name: 'Working Capital Calculator',
    slug: 'working-capital-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Measure liquidity.',
    inputs: [{ label: 'Assets', key: 'a', type: 'currency', defaultValue: 100000 }, { label: 'Liabilities', key: 'l', type: 'currency', defaultValue: 60000 }],
    outputs: [{ label: 'WC', key: 'wc', type: 'currency', formula: (v) => v.a - v.l }, { label: 'Ratio', key: 'r', type: 'number', formula: (v) => v.l > 0 ? v.a / v.l : 0 }],
    content: { title: 'WC Pro', introduction: 'Daily survival cash.', formula: 'WC = A - L', example: '$40k working capital.', tips: ['Keep ratio above 1.2.'], faq: [{ q: 'Assets?', a: 'Cash, AR, Inventory.' }] }
  },
  {
    id: 'inventory-turnover',
    name: 'Inventory Turnover Calculator',
    slug: 'inventory-turnover-calculator',
    category: 'business-finance',
    icon: ShoppingCart,
    description: 'How fast you sell stock.',
    inputs: [{ label: 'COGS', key: 'c', type: 'currency', defaultValue: 100000 }, { label: 'Avg Inv', key: 'i', type: 'currency', defaultValue: 20000 }],
    outputs: [{ label: 'Turns', key: 't', type: 'number', formula: (v) => v.i > 0 ? v.c / v.i : 0 }],
    content: { title: 'Turnover Pro', introduction: 'Warehouse efficiency.', formula: 'T = COGS / Inv', example: '5 turns per year.', tips: ['High turns = high liquidity.'], faq: [{ q: 'Ideal?', a: 'Depends on industry.' }] }
  },
  {
    id: 'cash-flow-forecast',
    name: 'Cash Flow Forecast Calculator',
    slug: 'cash-flow-forecast-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Predict cash balance.',
    inputs: [{ label: 'Start', key: 's', type: 'currency', defaultValue: 10000 }, { label: 'In', key: 'i', type: 'currency', defaultValue: 5000 }, { label: 'Out', key: 'o', type: 'currency', defaultValue: 3000 }],
    outputs: [{ label: 'End', key: 'e', type: 'currency', formula: (v) => v.s + v.i - v.o }],
    content: { title: 'Cash Pro', introduction: 'Avoid running dry.', formula: 'E = S + I - O', example: '$12k ending cash.', tips: ['Update weekly.'], faq: [{ q: 'Cash vs Profit?', a: 'Cash is actual money.' }] }
  },
  {
    id: 'employee-cost',
    name: 'Employee Cost Calculator',
    slug: 'employee-cost-calculator',
    category: 'business-finance',
    icon: Briefcase,
    description: 'Total cost of a hire.',
    inputs: [{ label: 'Salary', key: 's', type: 'currency', defaultValue: 60000 }, { label: 'Overhead (%)', key: 'o', type: 'percentage', defaultValue: 25 }],
    outputs: [{ label: 'Total', key: 't', type: 'currency', formula: (v) => v.s * (1 + v.o/100) }],
    content: { title: 'Hire Pro', introduction: 'Real cost of labor.', formula: 'Total = Salary * (1+O)', example: '$75k total cost.', tips: ['Factor in training time.'], faq: [{ q: 'Overhead?', a: 'Taxes, benefits, office.' }] }
  },
  {
    id: 'sales-tax-business',
    name: 'Sales Tax Calculator for Business',
    slug: 'sales-tax-calculator-for-business',
    category: 'business-finance',
    icon: DollarSign,
    description: 'Calculate tax to collect.',
    inputs: [{ label: 'Price', key: 'p', type: 'currency', defaultValue: 100 }, { label: 'Tax (%)', key: 't', type: 'percentage', defaultValue: 7 }],
    outputs: [{ label: 'Tax', key: 'tax', type: 'currency', formula: (v) => v.p * (v.t/100) }, { label: 'Total', key: 'total', type: 'currency', formula: (v) => v.p * (1 + v.t/100) }],
    content: { title: 'Tax Pro', introduction: 'Collect accurate taxes.', formula: 'Tax = P * T', example: '$107 total.', tips: ['Nexus rules apply.'], faq: [{ q: 'What is nexus?', a: 'Connection to a state.' }] }
  },
  {
    id: 'discount-pricing',
    name: 'Discount Pricing Calculator',
    slug: 'discount-pricing-calculator',
    category: 'business-finance',
    icon: DollarSign,
    description: 'Calculate sale price.',
    inputs: [{ label: 'Price', key: 'p', type: 'currency', defaultValue: 100 }, { label: 'Discount (%)', key: 'd', type: 'percentage', defaultValue: 20 }],
    outputs: [{ label: 'Sale', key: 's', type: 'currency', formula: (v) => v.p * (1 - v.d/100) }],
    content: { title: 'Discount Pro', introduction: 'Pricing for sales.', formula: 'Sale = P * (1-D)', example: '$80 sale price.', tips: ['Don\'t kill your margin.'], faq: [{ q: 'When to discount?', a: 'To move slow stock.' }] }
  },
  {
    id: 'depreciation',
    name: 'Depreciation Calculator Business',
    slug: 'depreciation-calculator-business',
    category: 'business-finance',
    icon: Building2,
    description: 'Calculate annual asset loss.',
    inputs: [{ label: 'Cost', key: 'c', type: 'currency', defaultValue: 10000 }, { label: 'Salvage', key: 's', type: 'currency', defaultValue: 2000 }, { label: 'Years', key: 'y', type: 'number', defaultValue: 5 }],
    outputs: [{ label: 'Annual', key: 'a', type: 'currency', formula: (v) => v.y > 0 ? (v.c - v.s) / v.y : 0 }],
    content: { title: 'Depreciation Pro', introduction: 'Asset tax strategy.', formula: 'D = (C-S)/Y', example: '$1600/year.', tips: ['Use for tax deductions.'], faq: [{ q: 'Straight line?', a: 'Standard simple method.' }] }
  },
  {
    id: 'budget-forecast',
    name: 'Budget Forecast Calculator',
    slug: 'budget-forecast-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Plan your yearly spend.',
    inputs: [{ label: 'Monthly Fixed', key: 'f', type: 'currency', defaultValue: 5000 }, { label: 'Monthly Var', key: 'v', type: 'currency', defaultValue: 2000 }],
    outputs: [{ label: 'Annual', key: 'a', type: 'currency', formula: (v) => (v.f + v.v) * 12 }],
    content: { title: 'Budget Pro', introduction: 'Financial roadmap.', formula: 'A = (F+V) * 12', example: '$84k annual budget.', tips: ['Review variance monthly.'], faq: [{ q: 'Variance?', a: 'Difference between budget and actual.' }] }
  },
  {
    id: 'profit-per-employee',
    name: 'Profit per Employee Calculator',
    slug: 'profit-per-employee-calculator',
    category: 'core-business',
    icon: Briefcase,
    description: 'Measure team efficiency.',
    inputs: [{ label: 'Total Profit', key: 'p', type: 'currency', defaultValue: 500000 }, { label: 'Employees', key: 'e', type: 'number', defaultValue: 10 }],
    outputs: [{ label: 'PPE', key: 'ppe', type: 'currency', formula: (v) => v.e > 0 ? v.p / v.e : 0 }],
    content: { title: 'PPE Pro', introduction: 'Efficiency benchmark.', formula: 'PPE = P / E', example: '$50k profit/employee.', tips: ['High PPE = high leverage.'], faq: [{ q: 'Target?', a: 'Varies by industry.' }] }
  },
  {
    id: 'revenue-per-customer',
    name: 'Revenue per Customer Calculator',
    slug: 'revenue-per-customer-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Average revenue per account.',
    inputs: [{ label: 'Revenue', key: 'r', type: 'currency', defaultValue: 100000 }, { label: 'Customers', key: 'c', type: 'number', defaultValue: 50 }],
    outputs: [{ label: 'RPC', key: 'rpc', type: 'currency', formula: (v) => v.c > 0 ? v.r / v.c : 0 }],
    content: { title: 'RPC Pro', introduction: 'Account value tracking.', formula: 'RPC = R / C', example: '$2000/customer.', tips: ['Upsell to increase RPC.'], faq: [{ q: 'Segmenting?', a: 'Track by customer type.' }] }
  },
  {
    id: 'minimum-viable-price',
    name: 'Minimum Viable Price Calculator',
    slug: 'minimum-viable-price-calculator',
    category: 'core-business',
    icon: DollarSign,
    description: 'Find your price floor.',
    inputs: [{ label: 'Variable Cost', key: 'v', type: 'currency', defaultValue: 20 }, { label: 'Fixed Cost Share', key: 'f', type: 'currency', defaultValue: 10 }],
    outputs: [{ label: 'MVP', key: 'mvp', type: 'currency', formula: (v) => v.v + v.f }],
    content: { title: 'MVP Price Pro', introduction: 'Break-even pricing.', formula: 'MVP = V + F', example: '$30 floor.', tips: ['Never sell below MVP.'], faq: [{ q: 'MVP?', a: 'Minimum Viable Price.' }] }
  },
  {
    id: 'operating-expense-ratio',
    name: 'Operating Expense Ratio Calculator',
    slug: 'operating-expense-ratio-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Efficiency of overhead.',
    inputs: [{ label: 'OpEx', key: 'o', type: 'currency', defaultValue: 3000 }, { label: 'Revenue', key: 'r', type: 'currency', defaultValue: 10000 }],
    outputs: [{ label: 'OER', key: 'oer', type: 'percentage', formula: (v) => v.r > 0 ? (v.o / v.r) * 100 : 0 }],
    content: { title: 'OER Pro', introduction: 'Overhead efficiency.', formula: 'OER = O / R', example: '30% OER.', tips: ['Lower OER is better.'], faq: [{ q: 'Healthy?', a: 'Under 40% is great.' }] }
  },
  {
    id: 'startup-funding-needs',
    name: 'Startup Funding Needs Calculator',
    slug: 'startup-funding-needs-calculator',
    category: 'core-business',
    icon: Building2,
    description: 'Calculate how much capital you need to reach profitability.',
    inputs: [{ label: 'Monthly Burn', key: 'burn', type: 'currency', defaultValue: 5000 }, { label: 'Months to Profit', key: 'months', type: 'number', defaultValue: 18 }, { label: 'Buffer (%)', key: 'buf', type: 'percentage', defaultValue: 20 }],
    outputs: [{ label: 'Total Funding Needed', key: 'total', type: 'currency', formula: (v) => (v.burn * v.months) * (1 + v.buf/100) }],
    content: { title: 'Funding Pro', introduction: 'Plan your seed round.', formula: 'Funding = (Burn * Months) * (1+Buffer)', example: '$5k burn for 18mo + 20% = $108k.', tips: ['Always raise 20% more than you think.'], faq: [{ q: 'Runway?', a: 'Time until cash runs out.' }] }
  },
  {
    id: 'budget-vs-expenses',
    name: 'Budget vs Expenses Calculator',
    slug: 'budget-vs-expenses-calculator',
    category: 'business-finance',
    icon: Calculator,
    description: 'Track variance between planned and actual spend.',
    inputs: [{ label: 'Budgeted', key: 'b', type: 'currency', defaultValue: 10000 }, { label: 'Actual', key: 'a', type: 'currency', defaultValue: 11000 }],
    outputs: [{ label: 'Variance', key: 'v', type: 'currency', formula: (v) => v.b - v.a }, { label: 'Variance %', key: 'vp', type: 'percentage', formula: (v) => v.b > 0 ? ((v.b - v.a) / v.b) * 100 : 0 }],
    content: { title: 'Variance Pro', introduction: 'Control your spending.', formula: 'Var = Budget - Actual', example: '$1k over budget.', tips: ['Analyze negative variances immediately.'], faq: [{ q: 'Good variance?', a: 'A positive variance is favorable.' }] }
  },
  {
    id: 'loan-vs-lease',
    name: 'Loan vs Lease Calculator',
    slug: 'loan-vs-lease-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Decide whether to buy or lease equipment.',
    inputs: [{ label: 'Lease Payment', key: 'lp', type: 'currency', defaultValue: 500 }, { label: 'Loan Payment', key: 'loanp', type: 'currency', defaultValue: 700 }, { label: 'Months', key: 'm', type: 'number', defaultValue: 36 }],
    outputs: [{ label: 'Lease Total', key: 'lt', type: 'currency', formula: (v) => v.lp * v.m }, { label: 'Loan Total', key: 'loant', type: 'currency', formula: (v) => v.loanp * v.m }],
    content: { title: 'Lease vs Buy Pro', introduction: 'Optimize asset acquisition.', formula: 'Total = Payment * Months', example: 'Compare total cash outflow.', tips: ['Consider tax benefits of leasing.'], faq: [{ q: 'Ownership?', a: 'Loans lead to ownership.' }] }
  },
  {
    id: 'compound-interest',
    name: 'Interest Compounding Calculator',
    slug: 'compound-interest-calculator',
    category: 'business-finance',
    icon: TrendingUp,
    description: 'Calculate wealth growth over time.',
    inputs: [{ label: 'Principal', key: 'p', type: 'currency', defaultValue: 10000 }, { label: 'Rate (%)', key: 'r', type: 'percentage', defaultValue: 7 }, { label: 'Years', key: 'y', type: 'number', defaultValue: 10 }],
    outputs: [{ label: 'Future Value', key: 'fv', type: 'currency', formula: (v) => v.p * Math.pow(1 + v.r/100, v.y) }],
    content: { title: 'Compounding Pro', introduction: 'The 8th wonder of the world.', formula: 'FV = P * (1+r)^t', example: '$10k at 7% for 10yrs = $19.6k.', tips: ['Start as early as possible.'], faq: [{ q: 'Rule of 72?', a: 'Years to double = 72 / Rate.' }] }
  },
  {
    id: 'time-value-money',
    name: 'Time Value of Money (TVM)',
    slug: 'time-value-money-calculator',
    category: 'business-finance',
    icon: Calculator,
    description: 'Calculate PV, FV, and payment values.',
    inputs: [{ label: 'Future Value', key: 'fv', type: 'currency', defaultValue: 10000 }, { label: 'Rate (%)', key: 'r', type: 'percentage', defaultValue: 5 }, { label: 'Years', key: 'y', type: 'number', defaultValue: 5 }],
    outputs: [{ label: 'Present Value', key: 'pv', type: 'currency', formula: (v) => v.fv / Math.pow(1 + v.r/100, v.y) }],
    content: { title: 'TVM Pro', introduction: 'Money today is worth more than tomorrow.', formula: 'PV = FV / (1+r)^n', example: '$10k in 5yrs at 5% is $7.8k today.', tips: ['Factor in inflation.'], faq: [{ q: 'PV?', a: 'Present Value.' }] }
  },
  {
    id: 'revenue-growth-rate',
    name: 'Revenue Growth Rate Calculator',
    slug: 'revenue-growth-rate-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Calculate MoM or YoY growth percentage.',
    inputs: [{ label: 'Previous Rev', key: 'p', type: 'currency', defaultValue: 50000 }, { label: 'Current Rev', key: 'c', type: 'currency', defaultValue: 65000 }],
    outputs: [{ label: 'Growth Rate', key: 'g', type: 'percentage', formula: (v) => v.p > 0 ? ((v.c - v.p) / v.p) * 100 : 0 }],
    content: { title: 'Growth Rate Pro', introduction: 'Scale tracking.', formula: 'G = (C-P)/P', example: '30% growth.', tips: ['Compare to industry averages.'], faq: [{ q: 'MoM?', a: 'Month over Month.' }] }
  },
  {
    id: 'profitability-index',
    name: 'Profitability Index Calculator',
    slug: 'profitability-index-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Rank potential business projects.',
    inputs: [{ label: 'PV of Cash Flows', key: 'pv', type: 'currency', defaultValue: 120000 }, { label: 'Investment', key: 'i', type: 'currency', defaultValue: 100000 }],
    outputs: [{ label: 'Profitability Index', key: 'pi', type: 'number', formula: (v) => v.i > 0 ? v.pv / v.i : 0 }],
    content: { title: 'PI Pro', introduction: 'Capital budgeting tool.', formula: 'PI = PV / Investment', example: '1.2 PI is good.', tips: ['Accept projects with PI > 1.'], faq: [{ q: 'PI purpose?', a: 'Ranks projects by efficiency.' }] }
  },
  {
    id: 'payback-period',
    name: 'Payback Period Calculator',
    slug: 'payback-period-calculator',
    category: 'core-business',
    icon: Calculator,
    description: 'Time required to recover an investment.',
    inputs: [{ label: 'Initial Cost', key: 'c', type: 'currency', defaultValue: 50000 }, { label: 'Annual Cash Flow', key: 'f', type: 'currency', defaultValue: 15000 }],
    outputs: [{ label: 'Years to Payback', key: 'p', type: 'number', formula: (v) => v.f > 0 ? v.c / v.f : 0 }],
    content: { title: 'Payback Pro', introduction: 'Risk assessment.', formula: 'Payback = Cost / Flow', example: '3.3 years.', tips: ['Shorter payback is less risky.'], faq: [{ q: 'Weakness?', a: 'Ignores TVM.' }] }
  },
  {
    id: 'business-valuation',
    name: 'Business Valuation Calculator',
    slug: 'business-valuation-calculator',
    category: 'core-business',
    icon: Building2,
    description: 'Estimate the worth of your company.',
    inputs: [{ label: 'Annual Profit', key: 'p', type: 'currency', defaultValue: 200000 }, { label: 'Multiplier', key: 'm', type: 'number', defaultValue: 3 }],
    outputs: [{ label: 'Estimated Value', key: 'v', type: 'currency', formula: (v) => v.p * v.m }],
    content: { title: 'Valuation Pro', introduction: 'Know your exit price.', formula: 'Value = Profit * Multiplier', example: '$600k value.', tips: ['Multipliers vary by industry.'], faq: [{ q: 'SDE?', a: 'Seller Discretionary Earnings.' }] }
  },
  {
    id: 'npv-calculator',
    name: 'Net Present Value (NPV)',
    slug: 'npv-calculator',
    category: 'core-business',
    icon: Calculator,
    description: 'Analyze project profitability with TVM.',
    inputs: [{ label: 'Investment', key: 'i', type: 'currency', defaultValue: 100000 }, { label: 'PV of Benefits', key: 'pv', type: 'currency', defaultValue: 130000 }],
    outputs: [{ label: 'NPV', key: 'npv', type: 'currency', formula: (v) => v.pv - v.i }],
    content: { title: 'NPV Pro', introduction: 'Modern project analysis.', formula: 'NPV = PV - I', example: '$30k net value.', tips: ['Positive NPV is a "go".'], faq: [{ q: 'Why NPV?', a: 'Best tool for long-term decisions.' }] }
  },
  {
    id: 'online-ad-spend-roi',
    name: 'Online Ad Spend ROI',
    slug: 'ad-spend-roi-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Calculate ROI for Google/FB Ads.',
    inputs: [{ label: 'Ad Spend', key: 's', type: 'currency', defaultValue: 1000 }, { label: 'Revenue', key: 'r', type: 'currency', defaultValue: 4000 }, { label: 'COGS', key: 'c', type: 'currency', defaultValue: 1000 }],
    outputs: [{ label: 'ROI', key: 'roi', type: 'percentage', formula: (v) => v.s > 0 ? ((v.r - v.c - v.s) / v.s) * 100 : 0 }],
    content: { title: 'Ad ROI Pro', introduction: 'Marketing efficiency.', formula: 'ROI = (Profit - Spend)/Spend', example: '200% ROI.', tips: ['Track attribution correctly.'], faq: [{ q: 'ROAS vs ROI?', a: 'ROI includes product costs.' }] }
  },
  {
    id: 'stripe-fee-calc',
    name: 'Stripe Fee Calculator',
    slug: 'stripe-fee-calculator',
    category: 'ecommerce',
    icon: DollarSign,
    description: 'Calculate Stripe transaction fees and net payout.',
    inputs: [{ label: 'Transaction Amount', key: 'a', type: 'currency', defaultValue: 100 }],
    outputs: [{ label: 'Stripe Fee', key: 'f', type: 'currency', formula: (v) => v.a * 0.029 + 0.3 }, { label: 'Net Payout', key: 'n', type: 'currency', formula: (v) => v.a - (v.a * 0.029 + 0.3) }],
    content: { title: 'Stripe Fee Pro', introduction: 'Plan your revenue payouts.', formula: 'Fee = 2.9% + $0.30', example: '$100 sale = $3.20 fee.', tips: ['Fees vary by country.'], faq: [{ q: 'International cards?', a: 'Usually +1%.' }] }
  },
  {
    id: 'paypal-fee-calc',
    name: 'PayPal Fee Calculator',
    slug: 'paypal-fee-calculator',
    category: 'ecommerce',
    icon: DollarSign,
    description: 'Calculate PayPal merchant fees.',
    inputs: [{ label: 'Invoice Amount', key: 'a', type: 'currency', defaultValue: 100 }],
    outputs: [{ label: 'PayPal Fee', key: 'f', type: 'currency', formula: (v) => v.a * 0.0349 + 0.49 }, { label: 'Net Received', key: 'n', type: 'currency', formula: (v) => v.a - (v.a * 0.0349 + 0.49) }],
    content: { title: 'PayPal Pro', introduction: 'Accurate merchant fee tracking.', formula: 'Fee = 3.49% + $0.49', example: '$100 = $3.98 fee.', tips: ['Check for non-profit rates.'], faq: [{ q: 'PayPal vs Stripe?', a: 'Stripe is generally cheaper.' }] }
  },
  {
    id: 'ebay-fee-calc',
    name: 'eBay Fee Calculator',
    slug: 'ebay-fee-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Calculate eBay final value fees and profit.',
    inputs: [{ label: 'Sold Price', key: 'p', type: 'currency', defaultValue: 100 }, { label: 'Ship Charge', key: 's', type: 'currency', defaultValue: 10 }, { label: 'Item Cost', key: 'c', type: 'currency', defaultValue: 40 }],
    outputs: [{ label: 'eBay Fee', key: 'f', type: 'currency', formula: (v) => (v.p + v.s) * 0.1325 + 0.3 }, { label: 'Net Profit', key: 'n', type: 'currency', formula: (v) => v.p + v.s - v.c - ((v.p + v.s) * 0.1325 + 0.3) }],
    content: { title: 'eBay Fee Pro', introduction: 'Flipping profit tool.', formula: 'Fee = (Price+Ship) * 13.25% + $0.30', example: '13.25% is standard for most cats.', tips: ['Include shipping in fee calc.'], faq: [{ q: 'Store subscriber?', a: 'Fees are lower for stores.' }] }
  },
  {
    id: 'etsy-fee-calc',
    name: 'Etsy Seller Fee Calculator',
    slug: 'etsy-fee-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Calculate Etsy listing and transaction fees.',
    inputs: [{ label: 'Price', key: 'p', type: 'currency', defaultValue: 50 }, { label: 'Ship Price', key: 's', type: 'currency', defaultValue: 5 }],
    outputs: [{ label: 'Etsy Fees', key: 'f', type: 'currency', formula: (v) => 0.2 + (v.p + v.s) * 0.065 + (v.p + v.s) * 0.03 + 0.25 }],
    content: { title: 'Etsy Fee Pro', introduction: 'Handmade business profit.', formula: 'Fees = $0.20 + 6.5% + 3% + $0.25', example: '$50 item ≈ $5.30 fees.', tips: ['Account for offsite ads.'], faq: [{ q: 'Listing fee?', a: '$0.20 per 4 months.' }] }
  },
  {
    id: 'dropshipping-profit',
    name: 'Dropshipping Profit Calculator',
    slug: 'dropshipping-profit-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Calculate dropshipping margins with ad spend.',
    inputs: [{ label: 'Sale Price', key: 'p', type: 'currency', defaultValue: 40 }, { label: 'Product Cost', key: 'c', type: 'currency', defaultValue: 15 }, { label: 'Ad CPA', key: 'a', type: 'currency', defaultValue: 10 }],
    outputs: [{ label: 'Profit', key: 'pr', type: 'currency', formula: (v) => v.p - v.c - v.a - (v.p * 0.03) }],
    content: { title: 'Dropship Pro', introduction: 'Scale profitably.', formula: 'Profit = Price - Cost - Ad - Fees', example: '$40 - $15 - $10 - $1.2 = $13.8.', tips: ['Keep ad cost below 30% of price.'], faq: [{ q: 'High returns?', a: 'Dropshipping returns can be 10%.' }] }
  },
  {
    id: 'consulting-fee-calc',
    name: 'Consulting Fee Calculator',
    slug: 'consulting-fee-calculator',
    category: 'freelancer-agency',
    icon: Briefcase,
    description: 'Determine your value-based consulting rate.',
    inputs: [{ label: 'Desired Annual', key: 'a', type: 'currency', defaultValue: 150000 }, { label: 'Days per Year', key: 'd', type: 'number', defaultValue: 180 }],
    outputs: [{ label: 'Daily Rate', key: 'r', type: 'currency', formula: (v) => v.a / v.d }],
    content: { title: 'Consulting Pro', introduction: 'Price your expertise.', formula: 'Rate = Annual / Billable Days', example: '$833 per day.', tips: ['Include prep and travel time.'], faq: [{ q: 'Value pricing?', a: 'Charge based on client ROI.' }] }
  },
  {
    id: 'agency-profit-calc',
    name: 'Agency Profit Calculator',
    slug: 'agency-profit-calculator',
    category: 'freelancer-agency',
    icon: Building2,
    description: 'Track agency net profit across multiple clients.',
    inputs: [{ label: 'Total Revenue', key: 'r', type: 'currency', defaultValue: 50000 }, { label: 'Payroll', key: 'p', type: 'currency', defaultValue: 25000 }, { label: 'Software/Rent', key: 's', type: 'currency', defaultValue: 5000 }],
    outputs: [{ label: 'Net Profit', key: 'n', type: 'currency', formula: (v) => v.r - v.p - v.s }],
    content: { title: 'Agency Pro', introduction: 'Manage agency overhead.', formula: 'Profit = Rev - Labor - Overhead', example: '50% margin is healthy.', tips: ['Track utilization rates.'], faq: [{ q: 'Healthy margin?', a: '20-40% for agencies.' }] }
  },
  {
    id: 'cost-per-lead-calc',
    name: 'Cost per Lead (CPL) Calculator',
    slug: 'cost-per-lead-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Measure the cost effectiveness of your marketing.',
    inputs: [{ label: 'Campaign Spend', key: 's', type: 'currency', defaultValue: 5000 }, { label: 'Total Leads', key: 'l', type: 'number', defaultValue: 250 }],
    outputs: [{ label: 'CPL', key: 'cpl', type: 'currency', formula: (v) => v.l > 0 ? v.s / v.l : 0 }],
    content: { title: 'CPL Pro', introduction: 'Marketing efficiency metric.', formula: 'CPL = Spend / Leads', example: '$20 per lead.', tips: ['Improve landing page for lower CPL.'], faq: [{ q: 'What is a lead?', a: 'A potential customer.' }] }
  },
  {
    id: 'cost-per-acquisition',
    name: 'Cost per Acquisition (CPA) Calculator',
    slug: 'cost-per-acquisition-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Measure the cost to acquire a paying customer.',
    inputs: [{ label: 'Total Spend', key: 's', type: 'currency', defaultValue: 10000 }, { label: 'New Customers', key: 'c', type: 'number', defaultValue: 100 }],
    outputs: [{ label: 'CPA', key: 'cpa', type: 'currency', formula: (v) => v.c > 0 ? v.s / v.c : 0 }],
    content: { title: 'CPA Pro', introduction: 'The ultimate growth metric.', formula: 'CPA = Spend / Customers', example: '$100 per customer.', tips: ['CPA must be lower than LTV.'], faq: [{ q: 'CPA vs CAC?', a: 'Often used interchangeably.' }] }
  },
  {
    id: 'email-campaign-roi',
    name: 'Email Campaign ROI Calculator',
    slug: 'email-campaign-roi-calculator',
    category: 'marketing-sales',
    icon: Mail,
    description: 'Measure the profit from your email marketing.',
    inputs: [{ label: 'Software Cost', key: 'c', type: 'currency', defaultValue: 100 }, { label: 'Revenue Generated', key: 'r', type: 'currency', defaultValue: 2500 }],
    outputs: [{ label: 'ROI', key: 'roi', type: 'percentage', formula: (v) => v.c > 0 ? ((v.r - v.c) / v.c) * 100 : 0 }],
    content: { title: 'Email ROI Pro', introduction: 'Most profitable channel math.', formula: 'ROI = (Rev-Cost)/Cost', example: '2400% ROI.', tips: ['Segment your list.'], faq: [{ q: 'Average ROI?', a: 'Often $36 for every $1 spent.' }] }
  },
  {
    id: 'influencer-roi-calc',
    name: 'Influencer ROI Calculator',
    slug: 'influencer-roi-calculator',
    category: 'marketing-sales',
    icon: TrendingUp,
    description: 'Measure influencer campaign performance.',
    inputs: [{ label: 'Influencer Fee', key: 'f', type: 'currency', defaultValue: 1000 }, { label: 'Revenue from Promo', key: 'r', type: 'currency', defaultValue: 3500 }],
    outputs: [{ label: 'ROI', key: 'roi', type: 'percentage', formula: (v) => v.f > 0 ? ((v.r - v.f) / v.f) * 100 : 0 }],
    content: { title: 'Influencer Pro', introduction: 'Track social spend.', formula: 'ROI = (Rev-Fee)/Fee', example: '250% ROI.', tips: ['Use unique promo codes.'], faq: [{ q: 'Nano vs Macro?', a: 'Nanos often have better ROI.' }] }
  },
  {
    id: 'freelancer-project-margin',
    name: 'Freelancer Project Margin Calculator',
    slug: 'freelancer-project-margin-calculator',
    category: 'freelancer-agency',
    icon: DollarSign,
    description: 'Calculate net profit on a specific project.',
    inputs: [{ label: 'Project Price', key: 'p', type: 'currency', defaultValue: 5000 }, { label: 'Hours Spent', key: 'h', type: 'number', defaultValue: 40 }, { label: 'Hourly Internal Cost', key: 'c', type: 'currency', defaultValue: 50 }],
    outputs: [{ label: 'Net Profit', key: 'pr', type: 'currency', formula: (v) => v.p - (v.h * v.c) }],
    content: { title: 'Project Margin Pro', introduction: 'Ensure every job pays.', formula: 'Profit = Price - (Hours * Cost)', example: '$5k - $2k = $3k profit.', tips: ['Track time meticulously.'], faq: [{ q: 'Scope creep?', a: 'Reduces your profit margin.' }] }
  },
  {
    id: 'irr-calculator',
    name: 'Internal Rate of Return (IRR)',
    slug: 'irr-calculator',
    category: 'core-business',
    icon: Calculator,
    description: 'Measure the efficiency of an investment.',
    inputs: [{ label: 'Annual Cash Flow', key: 'f', type: 'currency', defaultValue: 25000 }, { label: 'Total Investment', key: 'i', type: 'currency', defaultValue: 100000 }, { label: 'Years', key: 'y', type: 'number', defaultValue: 5 }],
    outputs: [{ label: 'IRR Estimate', key: 'irr', type: 'percentage', formula: (v) => (Math.pow(v.f * v.y / v.i, 1/v.y) - 1) * 100 }],
    content: { title: 'IRR Pro', introduction: 'Advanced capital analysis.', formula: 'Estimated IRR logic.', example: 'Compare to your hurdle rate.', tips: ['Higher IRR is always better.'], faq: [{ q: 'IRR vs ROI?', a: 'IRR factors in time.' }] }
  },
  {
    id: 'mrr-churn-growth-sim',
    name: 'SaaS MRR Churn vs Growth Simulator',
    slug: 'mrr-churn-growth-simulator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Simulate how churn affects your 12-month MRR.',
    inputs: [{ label: 'Starting MRR', key: 's', type: 'currency', defaultValue: 5000 }, { label: 'Monthly Growth (%)', key: 'g', type: 'percentage', defaultValue: 15 }, { label: 'Monthly Churn (%)', key: 'c', type: 'percentage', defaultValue: 5 }],
    outputs: [{ label: 'Year End MRR', key: 'e', type: 'currency', formula: (v) => v.s * Math.pow(1 + (v.g - v.c)/100, 12) }],
    content: { title: 'Churn Sim Pro', introduction: 'Predict the death cross.', formula: 'Ending = Start * (1 + net_growth)^12', example: '15% growth - 5% churn = 10% net.', tips: ['Net negative churn is the goal.'], faq: [{ q: 'Net growth?', a: 'Growth minus Churn.' }] }
  },
  {
    id: 'ltv-cac-ratio-calc',
    name: 'LTV to CAC Ratio Calculator',
    slug: 'ltv-cac-ratio-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'The golden metric of SaaS efficiency.',
    inputs: [{ label: 'LTV', key: 'ltv', type: 'currency', defaultValue: 1500 }, { label: 'CAC', key: 'cac', type: 'currency', defaultValue: 500 }],
    outputs: [{ label: 'Ratio', key: 'r', type: 'number', formula: (v) => v.cac > 0 ? v.ltv / v.cac : 0 }],
    content: { title: 'LTV:CAC Pro', introduction: 'Measure unit efficiency.', formula: 'Ratio = LTV / CAC', example: '3.0 is standard.', tips: ['Aim for 3:1 or higher.'], faq: [{ q: 'Too high?', a: 'Might mean you\'re not spending enough.' }] }
  },
  {
    id: 'burn-rate',
    name: 'Burn Rate Calculator',
    slug: 'burn-rate-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Track how fast your startup is spending its capital.',
    inputs: [{ label: 'Starting Cash', key: 's', type: 'currency', defaultValue: 100000 }, { label: 'Ending Cash', key: 'e', type: 'currency', defaultValue: 80000 }, { label: 'Months', key: 'm', type: 'number', defaultValue: 1 }],
    outputs: [{ label: 'Monthly Burn', key: 'b', type: 'currency', formula: (v) => v.m > 0 ? (v.s - v.e) / v.m : 0 }, { label: 'Runway (Months)', key: 'r', type: 'number', formula: (v) => {
      const burn = v.m > 0 ? (v.s - v.e) / v.m : 0;
      return burn > 0 ? v.e / burn : 0;
    }}],
    content: { title: 'Burn Rate Pro', introduction: 'The pulse of your startup.', formula: 'Burn = (S-E)/M', example: '$20k/mo burn.', tips: ['Always keep 6 months of runway.'], faq: [{ q: 'Gross vs Net Burn?', a: 'Net burn includes revenue.' }] }
  },
  {
    id: 'run-rate',
    name: 'Run Rate Calculator',
    slug: 'run-rate-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Project your future performance based on current data.',
    inputs: [{ label: 'Current Revenue', key: 'r', type: 'currency', defaultValue: 10000 }, { label: 'Period (Months)', key: 'm', type: 'number', defaultValue: 1 }],
    outputs: [{ label: 'Annual Run Rate', key: 'arr', type: 'currency', formula: (v) => v.m > 0 ? (v.r / v.m) * 12 : 0 }],
    content: { title: 'Run Rate Pro', introduction: 'Project your future scale.', formula: 'ARR = (Rev / M) * 12', example: '$120k ARR.', tips: ['Avoid using one-time peaks.'], faq: [{ q: 'When to use?', a: 'For high-growth projections.' }] }
  },
  {
    id: 'cac-payback',
    name: 'CAC Payback Period',
    slug: 'cac-payback-period-calculator',
    category: 'saas-metrics',
    icon: BarChart4,
    description: 'How many months to recover your marketing spend.',
    inputs: [{ label: 'CAC', key: 'cac', type: 'currency', defaultValue: 500 }, { label: 'Monthly ARPU', key: 'arpu', type: 'currency', defaultValue: 50 }, { label: 'Gross Margin (%)', key: 'm', type: 'percentage', defaultValue: 80 }],
    outputs: [{ label: 'Months to Payback', key: 'p', type: 'number', formula: (v) => (v.arpu * (v.m/100)) > 0 ? v.cac / (v.arpu * (v.m/100)) : 0 }],
    content: { title: 'Payback Pro', introduction: 'Growth efficiency metric.', formula: 'P = CAC / (ARPU * GM%)', example: '12.5 months.', tips: ['Aim for under 12 months.'], faq: [{ q: 'Why margin?', a: 'You only pay back with profit.' }] }
  },
  {
    id: 'sales-commission',
    name: 'Sales Commission Calculator',
    slug: 'sales-commission-calculator',
    category: 'marketing-sales',
    icon: DollarSign,
    description: 'Calculate rep commissions based on tiers and rates.',
    inputs: [{ label: 'Sales Amount', key: 's', type: 'currency', defaultValue: 50000 }, { label: 'Commission (%)', key: 'r', type: 'percentage', defaultValue: 10 }],
    outputs: [{ label: 'Total Commission', key: 'c', type: 'currency', formula: (v) => v.s * (v.r/100) }],
    content: { title: 'Commission Pro', introduction: 'Incentivize your sales team.', formula: 'C = S * R', example: '$5,000 commission.', tips: ['Use tiers for high performance.'], faq: [{ q: 'Draw?', a: 'Prepayment of commission.' }] }
  },
  {
    id: 'cpc-vs-cpm',
    name: 'CPC vs CPM Calculator',
    slug: 'cpc-vs-cpm-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Compare ad cost models based on CTR.',
    inputs: [{ label: 'CPM ($)', key: 'cpm', type: 'currency', defaultValue: 10 }, { label: 'CTR (%)', key: 'ctr', type: 'percentage', defaultValue: 1 }],
    outputs: [{ label: 'Equivalent CPC', key: 'cpc', type: 'currency', formula: (v) => v.ctr > 0 ? (v.cpm / 1000) / (v.ctr/100) : 0 }],
    content: { title: 'Ad Model Pro', introduction: 'Choose the cheapest ad model.', formula: 'CPC = (CPM/1000) / CTR', example: '$1.00 CPC.', tips: ['High CTR favors CPM models.'], faq: [{ q: 'CTR?', a: 'Click Through Rate.' }] }
  },
  {
    id: 'social-media-roi',
    name: 'Social Media ROI Calculator',
    slug: 'social-media-roi-calculator',
    category: 'marketing-sales',
    icon: TrendingUp,
    description: 'Track the profit from your social media efforts.',
    inputs: [{ label: 'Social Spend', key: 's', type: 'currency', defaultValue: 2000 }, { label: 'Sales from Social', key: 'r', type: 'currency', defaultValue: 8000 }],
    outputs: [{ label: 'ROI', key: 'roi', type: 'percentage', formula: (v) => v.s > 0 ? ((v.r - v.s) / v.s) * 100 : 0 }],
    content: { title: 'Social ROI Pro', introduction: 'Validate your social presence.', formula: 'ROI = (Rev-Spend)/Spend', example: '300% ROI.', tips: ['Use tracking pixels.'], faq: [{ q: 'Brand value?', a: 'Harder to track but vital.' }] }
  },
  {
    id: 'cltv-payback-ratio',
    name: 'CLTV to Payback Ratio',
    slug: 'cltv-payback-ratio-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Advanced efficiency metric for SaaS companies.',
    inputs: [{ label: 'CLTV', key: 'ltv', type: 'currency', defaultValue: 1000 }, { label: 'Payback Months', key: 'm', type: 'number', defaultValue: 12 }],
    outputs: [{ label: 'Efficiency Index', key: 'i', type: 'number', formula: (v) => v.m > 0 ? v.ltv / v.m : 0 }],
    content: { title: 'Efficiency Pro', introduction: 'The ultimate SaaS scaling metric.', formula: 'Index = CLTV / Months', example: '83.3 index.', tips: ['Higher is more efficient.'], faq: [{ q: 'Goal?', a: 'Varies by capital efficiency.' }] }
  },
  {
    id: 'working-capital-ratio',
    name: 'Working Capital Ratio Calculator',
    slug: 'working-capital-ratio-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Measure your ability to pay short-term debts.',
    inputs: [{ label: 'Current Assets', key: 'a', type: 'currency', defaultValue: 150000 }, { label: 'Current Liabilities', key: 'l', type: 'currency', defaultValue: 100000 }],
    outputs: [{ label: 'Ratio', key: 'r', type: 'number', formula: (v) => v.l > 0 ? v.a / v.l : 0 }],
    content: { title: 'WC Ratio Pro', introduction: 'Measure financial health.', formula: 'Ratio = Assets / Liabilities', example: '1.5 ratio.', tips: ['1.2-2.0 is usually ideal.'], faq: [{ q: 'Below 1.0?', a: 'Sign of liquidity problems.' }] }
  },
  {
    id: 'debt-to-equity-calc',
    name: 'Debt to Equity Calculator',
    slug: 'debt-to-equity-calculator',
    category: 'business-finance',
    icon: Building2,
    description: 'Measure your financial leverage.',
    inputs: [{ label: 'Total Debt', key: 'd', type: 'currency', defaultValue: 200000 }, { label: 'Total Equity', key: 'e', type: 'currency', defaultValue: 300000 }],
    outputs: [{ label: 'D/E Ratio', key: 'r', type: 'number', formula: (v) => v.e > 0 ? v.d / v.e : 0 }],
    content: { title: 'Leverage Pro', introduction: 'Understand your risk profile.', formula: 'D/E = Debt / Equity', example: '0.67 ratio.', tips: ['High ratio means more risk.'], faq: [{ q: 'Ideal?', a: 'Depends on industry.' }] }
  },
  {
    id: 'customer-churn-rate',
    name: 'Customer Churn Rate',
    slug: 'customer-churn-rate-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Calculate the percentage of customers lost.',
    inputs: [{ label: 'Lost Customers', key: 'l', type: 'number', defaultValue: 5 }, { label: 'Start Customers', key: 's', type: 'number', defaultValue: 100 }],
    outputs: [{ label: 'Churn Rate', key: 'r', type: 'percentage', formula: (v) => v.s > 0 ? (v.l / v.s) * 100 : 0 }],
    content: { title: 'Churn Pro', introduction: 'The silent killer of SaaS.', formula: 'Churn = Lost / Start', example: '5% churn.', tips: ['Focus on active users.'], faq: [{ q: 'Net churn?', a: 'Includes expansion revenue.' }] }
  },
  {
    id: 'markup-percentage-calc',
    name: 'Markup Percentage Calculator',
    slug: 'markup-percentage-calculator',
    category: 'core-business',
    icon: DollarSign,
    description: 'Calculate the markup percentage needed to reach a target price.',
    inputs: [{ label: 'Cost', key: 'c', type: 'currency', defaultValue: 100 }, { label: 'Selling Price', key: 'p', type: 'currency', defaultValue: 150 }],
    outputs: [{ label: 'Markup %', key: 'm', type: 'percentage', formula: (v) => v.c > 0 ? ((v.p - v.c) / v.c) * 100 : 0 }],
    content: { title: 'Markup Pro', introduction: 'Reverse engineer your pricing.', formula: 'Markup % = (Price - Cost) / Cost', example: '50% markup.', tips: ['Markup is based on cost.'], faq: [{ q: 'Markup vs Margin?', a: 'Markup is cost-based; Margin is price-based.' }] }
  },
  {
    id: 'roi-marketing-calc',
    name: 'Marketing ROI Pro',
    slug: 'marketing-roi-pro-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Calculate return on investment for marketing campaigns.',
    inputs: [{ label: 'Spend', key: 's', type: 'currency', defaultValue: 1000 }, { label: 'Profit', key: 'p', type: 'currency', defaultValue: 5000 }],
    outputs: [{ label: 'ROI', key: 'r', type: 'percentage', formula: (v) => v.s > 0 ? ((v.p - v.s) / v.s) * 100 : 0 }],
    content: { title: 'Marketing ROI Pro', introduction: 'Validate your ad spend.', formula: 'ROI = (Profit - Spend) / Spend', example: '400% ROI.', tips: ['Include all campaign costs.'], faq: [{ q: 'Good ROI?', a: 'Anything over 100% is profitable.' }] }
  },
  {
    id: 'annual-mrr-churn',
    name: 'Annual MRR Churn Calculator',
    slug: 'annual-mrr-churn-calculator',
    category: 'saas-metrics',
    icon: TrendingUp,
    description: 'Project annual revenue loss from monthly churn.',
    inputs: [{ label: 'Starting MRR', key: 's', type: 'currency', defaultValue: 10000 }, { label: 'Monthly Churn (%)', key: 'c', type: 'percentage', defaultValue: 3 }],
    outputs: [{ label: 'Annual Revenue Loss', key: 'l', type: 'currency', formula: (v) => {
      let totalLoss = 0;
      let currentMRR = v.s;
      for(let i=0; i<12; i++) {
        const churned = currentMRR * (v.c / 100);
        totalLoss += churned;
        currentMRR -= churned;
      }
      return totalLoss;
    }}],
    content: { title: 'Annual Churn Pro', introduction: 'See the true cost of churn.', formula: 'Compound churn logic.', example: '$3k/mo churn = significant annual loss.', tips: ['Retention is cheaper than acquisition.'], faq: [{ q: 'Net churn?', a: 'Includes expansion.' }] }
  },
  {
    id: 'amazon-profit-margin',
    name: 'Amazon Profit Margin',
    slug: 'amazon-profit-margin-calculator',
    category: 'ecommerce',
    icon: ShoppingCart,
    description: 'Net margin for Amazon sellers including all platform fees.',
    inputs: [{ label: 'Price', key: 'p', type: 'currency', defaultValue: 40 }, { label: 'COGS', key: 'c', type: 'currency', defaultValue: 10 }, { label: 'FBA Fee', key: 'f', type: 'currency', defaultValue: 6 }],
    outputs: [{ label: 'Net Profit', key: 'n', type: 'currency', formula: (v) => v.p - v.c - v.f - (v.p * 0.15) }, { label: 'Margin', key: 'm', type: 'percentage', formula: (v) => {
      const net = v.p - v.c - v.f - (v.p * 0.15);
      return v.p > 0 ? (net / v.p) * 100 : 0;
    }}],
    content: { title: 'Amazon Margin Pro', introduction: 'FBA business health.', formula: 'Margin = (Price - Cost - Fees) / Price', example: 'Aim for 20%+ margin.', tips: ['Watch storage fees in Q4.'], faq: [{ q: 'Referral fee?', a: 'Usually 15%.' }] }
  },
  {
    id: 'burn-rate-runway',
    name: 'Burn Rate & Runway Pro',
    slug: 'burn-rate-runway-pro',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Calculate how long your startup capital will last.',
    inputs: [{ label: 'Cash on Hand', key: 'c', type: 'currency', defaultValue: 250000 }, { label: 'Monthly Spend', key: 's', type: 'currency', defaultValue: 30000 }, { label: 'Monthly Revenue', key: 'r', type: 'currency', defaultValue: 10000 }],
    outputs: [{ label: 'Monthly Burn', key: 'b', type: 'currency', formula: (v) => v.s - v.r }, { label: 'Runway (Months)', key: 'run', type: 'number', formula: (v) => (v.s - v.r) > 0 ? v.c / (v.s - v.r) : Infinity }],
    content: { title: 'Runway Pro', introduction: 'Vital for funded startups.', formula: 'Runway = Cash / (Spend - Rev)', example: '12 months of runway.', tips: ['Raise 6 months before you run out.'], faq: [{ q: 'Zero burn?', a: 'Default-alive status.' }] }
  },
  {
    id: 'product-roi-calc',
    name: 'Product Development ROI',
    slug: 'product-development-roi',
    category: 'core-business',
    icon: Calculator,
    description: 'Calculate ROI for developing a new product or feature.',
    inputs: [{ label: 'Dev Cost', key: 'c', type: 'currency', defaultValue: 20000 }, { label: 'Expected Profit', key: 'p', type: 'currency', defaultValue: 100000 }],
    outputs: [{ label: 'ROI', key: 'r', type: 'percentage', formula: (v) => v.c > 0 ? (v.p / v.c) * 100 : 0 }],
    content: { title: 'Dev ROI Pro', introduction: 'Prioritize your roadmap.', formula: 'ROI = Profit / Dev Cost', example: '5x return on dev.', tips: ['Include opportunity costs.'], faq: [{ q: 'Time to build?', a: 'Affects the ROI timeline.' }] }
  },
  {
    id: 'conversion-value-calc',
    name: 'Lead Conversion Value',
    slug: 'lead-conversion-value-calculator',
    category: 'marketing-sales',
    icon: BarChart4,
    description: 'Calculate what a single lead is worth to your business.',
    inputs: [{ label: 'Close Rate (%)', key: 'r', type: 'percentage', defaultValue: 10 }, { label: 'Avg Deal Value', key: 'v', type: 'currency', defaultValue: 5000 }],
    outputs: [{ label: 'Lead Value', key: 'l', type: 'currency', formula: (v) => v.v * (v.r / 100) }],
    content: { title: 'Lead Value Pro', introduction: 'Optimize your CPL targets.', formula: 'Value = Deal * Close Rate', example: '$500 per lead.', tips: ['Spend less than lead value.'], faq: [{ q: 'Target CPL?', a: 'Should be < 20% of lead value.' }] }
  },
  {
    id: 'break-even-time',
    name: 'Time to Break Even',
    slug: 'time-to-break-even-calculator',
    category: 'core-business',
    icon: TrendingUp,
    description: 'Calculate how many months until your initial investment is paid back.',
    inputs: [{ label: 'Investment', key: 'i', type: 'currency', defaultValue: 50000 }, { label: 'Monthly Profit', key: 'p', type: 'currency', defaultValue: 2500 }],
    outputs: [{ label: 'Months', key: 'm', type: 'number', formula: (v) => v.p > 0 ? v.i / v.p : Infinity }],
    content: { title: 'Payback Time Pro', introduction: 'Financial risk management.', formula: 'Months = Invest / Profit', example: '20 months.', tips: ['Aim for < 24 months.'], faq: [{ q: 'Why track?', a: 'Measures capital efficiency.' }] }
  },
  {
    id: 'referral-program-roi',
    name: 'Referral Program ROI',
    slug: 'referral-program-roi-calculator',
    category: 'marketing-sales',
    icon: TrendingUp,
    description: 'Calculate the ROI of your customer referral program.',
    inputs: [{ label: 'Incentive Cost', key: 'c', type: 'currency', defaultValue: 20 }, { label: 'New Customer LTV', key: 'l', type: 'currency', defaultValue: 1000 }],
    outputs: [{ label: 'ROI', key: 'r', type: 'percentage', formula: (v) => v.c > 0 ? (v.l / v.c) * 100 : 0 }],
    content: { title: 'Referral ROI Pro', introduction: 'Organic growth math.', formula: 'ROI = LTV / Incentive', example: '50x return on referral.', tips: ['Referrals have higher retention.'], faq: [{ q: 'Best incentive?', a: 'Cash or credit works best.' }] }
  },
  {
    id: 'arpu-calc',
    name: 'ARPU Calculator Pro',
    slug: 'arpu-calculator-pro',
    category: 'saas-metrics',
    icon: Calculator,
    description: 'Calculate Average Revenue Per User/Account.',
    inputs: [{ label: 'Total Revenue', key: 'r', type: 'currency', defaultValue: 100000 }, { label: 'Total Users', key: 'u', type: 'number', defaultValue: 1000 }],
    outputs: [{ label: 'ARPU', key: 'a', type: 'currency', formula: (v) => v.u > 0 ? v.r / v.u : 0 }],
    content: { title: 'ARPU Pro', introduction: 'SaaS efficiency metric.', formula: 'ARPU = Rev / Users', example: '$100 ARPU.', tips: ['Segment ARPU by plan.'], faq: [{ q: 'ARPU vs ARPA?', a: 'Usually identical.' }] }
  }
];

