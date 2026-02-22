import React, { useState, useEffect } from 'react';
import { Calendar, CreditCard, Percent, Users, DollarSign, Dumbbell, AlertCircle, Gift, ArrowRight, ArrowLeft, CheckCircle, Activity, Zap, Target, Heart, Trophy, Apple, Brain, Shield, Eye, Scale, Sparkles } from 'lucide-react';

const FitClinicPricing = () => {
  const [step, setStep] = useState('start');
  const [mainGoals, setMainGoals] = useState([]);
  const [subGoals, setSubGoals] = useState([]);
  const [expertiseLevel, setExpertiseLevel] = useState('');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [preferredCommunication, setPreferredCommunication] = useState('');
  const [sessionsPerWeek, setSessionsPerWeek] = useState('');
  const [commitmentWeeks, setCommitmentWeeks] = useState('');
  const [paymentFrequency, setPaymentFrequency] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isFirstPackage, setIsFirstPackage] = useState('');
  const [coachingTier, setCoachingTier] = useState('');
  const [recommendation, setRecommendation] = useState(null);
  const [error, setError] = useState('');
  
  const [useCardOnFile, setUseCardOnFile] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cvv, setCvv] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  
  const [achChoice, setAchChoice] = useState('');
  const [clientRoutingNumber, setClientRoutingNumber] = useState('');
  const [clientAccountNumber, setClientAccountNumber] = useState('');
  const [clientBankName, setClientBankName] = useState('');
  const [clientAccountHolderName, setClientAccountHolderName] = useState('');
  const [achAuthSignature, setAchAuthSignature] = useState('');
  const [agreedToAchAuth, setAgreedToAchAuth] = useState(false);
  
  const [clientName, setClientName] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [signature, setSignature] = useState('');

  const basePricing = {
    '4': { paidInFull: 350, monthly: 350, savings: 0 },
    '8': { paidInFull: 650, monthly: 325, savings: 50 },
    '12': { paidInFull: 900, monthly: 300, savings: 150 },
    '16': { paidInFull: 1100, monthly: 275, savings: 300 },
    '24': { paidInFull: 1650, monthly: 250, savings: 450 }
  };

  const packageTiers = {
    '1': { name: 'Bronze', color: '#b45309' },
    '2': { name: 'Silver', color: '#64748b' },
    '3': { name: 'Gold', color: '#f59e0b' },
    '4': { name: 'Platinum', color: '#0891b2' },
    '5': { name: 'Elite', color: '#7c3aed' }
  };

  const coachingPricing = {
    'none': { name: 'No Check-ins', weeklyRate: 0, oneTime: 0 },
    'monthly': { name: 'Monthly Oversight', weeklyRate: 12, oneTime: 0 },
    'weekly': { name: 'Weekly Check-ins', weeklyRate: 69, oneTime: 0 }
  };

  const mainGoalOptions = [
    { id: 'motion', label: 'Motion', subtitle: 'MOBILITY AND RANGE OF MOTION', icon: Activity, color: '#0891b2' },
    { id: 'muscle', label: 'Muscle', subtitle: 'BUILDING MUSCLE AND STRENGTH', icon: Zap, color: '#f59e0b' },
    { id: 'mindset', label: 'Mindset', subtitle: 'BUILDING ROUTINE, STRUCTURE, AND HABITS', icon: Brain, color: '#8b5cf6' }
  ];

  const subGoalOptions = {
    motion: [
      { id: 'functional', label: 'Functional day-to-day movement', icon: Activity },
      { id: 'stability', label: 'Stability & balance', icon: Scale },
      { id: 'range', label: 'Range of motion & quality of movement', icon: Sparkles },
      { id: 'injury', label: 'Injury prevention, pain-free', icon: Shield }
    ],
    muscle: [
      { id: 'foundation', label: 'Build foundation of strength/muscle', icon: Zap },
      { id: 'aesthetic', label: 'Aesthetically improve (lose fat/build muscle)', icon: Eye },
      { id: 'competitive', label: 'Competitive powerlifting/bodybuilding', icon: Trophy }
    ],
    mindset: [
      { id: 'accountability', label: 'Mindset coach (accountability)', icon: Brain },
      { id: 'nutrition', label: 'Nutritionist only (less $$)', icon: Apple },
      { id: 'nocheckins', label: 'No check-ins needed', icon: Target }
    ]
  };

  const expertiseLevels = [
    { id: 'beginner', label: 'Beginner' },
    { id: 'less1', label: '<1 year' },
    { id: '1to3', label: '1-3 years' },
    { id: 'over3', label: 'Over 3 years' }
  ];

  const toggleMainGoal = (goalId) => {
    setMainGoals(prev => {
      const newGoals = prev.includes(goalId) 
        ? prev.filter(g => g !== goalId)
        : [...prev, goalId];
      
      // Remove sub-goals for deselected main goals
      if (!newGoals.includes(goalId)) {
        setSubGoals(prevSub => prevSub.filter(sg => {
          const goalSubs = subGoalOptions[goalId]?.map(s => s.id) || [];
          return !goalSubs.includes(sg);
        }));
      }
      
      return newGoals;
    });
  };

  const toggleSubGoal = (subId) => {
    setSubGoals(prev => 
      prev.includes(subId) 
        ? prev.filter(g => g !== subId)
        : [...prev, subId]
    );
  };

  const submitMainGoals = () => {
    if (mainGoals.length === 0) {
      setError('Please select at least one area');
      return;
    }
    setError('');
    setStep('subgoals');
  };

  const submitSubGoals = () => {
    if (subGoals.length === 0) {
      setError('Please select at least one focus area');
      return;
    }
    if (!expertiseLevel) {
      setError('Please indicate your level of expertise');
      return;
    }
    setError('');
    setStep('basic_info');
  };

  const submitBasicInfo = () => {
    if (!fullName || !phoneNumber || !email || !preferredCommunication) {
      setError('Please fill in all fields');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    setClientName(fullName);
    setStep('calculator');
  };

  const calculatePotentialSavings = (freq) => {
    if (!sessionsPerWeek || !commitmentWeeks) return 0;
    const sessions = parseInt(sessionsPerWeek);
    const weeks = parseInt(commitmentWeeks);
    const pricing = basePricing[commitmentWeeks];
    
    if (freq === 'paidInFull') {
      return (pricing.paidInFull * sessions * 0.10).toFixed(0);
    } else if (freq === 'monthly') {
      return (pricing.monthly * sessions * (weeks / 4) * 0.05).toFixed(0);
    }
    return 0;
  };

  const calculatePaymentMethodSavings = () => {
    if (!sessionsPerWeek || !commitmentWeeks || !paymentFrequency) return 0;
    
    const sessions = parseInt(sessionsPerWeek);
    const weeks = parseInt(commitmentWeeks);
    const pricing = basePricing[commitmentWeeks];
    
    let trainingPrice = paymentFrequency === 'paidInFull' 
      ? pricing.paidInFull * sessions
      : paymentFrequency === 'monthly' 
        ? pricing.monthly * sessions 
        : (pricing.monthly / 4) * sessions;
    
    let coachingPrice = 0;
    if (coachingTier && coachingTier !== 'none') {
      const coaching = coachingPricing[coachingTier];
      if (paymentFrequency === 'paidInFull') {
        coachingPrice = isFirstPackage === 'yes' 
          ? coaching.weeklyRate * Math.max(0, weeks - 4)
          : coaching.weeklyRate * weeks;
      } else if (paymentFrequency === 'monthly') {
        coachingPrice = isFirstPackage === 'yes' ? 0 : coaching.weeklyRate * 4;
      } else {
        coachingPrice = isFirstPackage === 'yes' ? 0 : coaching.weeklyRate;
      }
    }
    
    let firstPackageFee = isFirstPackage === 'yes' ? 250 : 0;
    let subtotal = trainingPrice + coachingPrice + firstPackageFee;
    let totalPackageValue = paymentFrequency === 'weekly' ? subtotal * weeks : paymentFrequency === 'monthly' ? subtotal * (weeks / 4) : subtotal;
    
    let paymentFreqDiscount = paymentFrequency === 'paidInFull' ? totalPackageValue * 0.10 : paymentFrequency === 'monthly' ? totalPackageValue * 0.05 : 0;
    totalPackageValue = totalPackageValue - paymentFreqDiscount;
    
    return (totalPackageValue * 0.015).toFixed(0);
  };

  const calculatePrice = () => {
    setError('');
    setRecommendation(null);

    if (!sessionsPerWeek || !commitmentWeeks || !paymentFrequency || !paymentMethod || !isFirstPackage) return;
    if (isFirstPackage === 'yes' && !coachingTier) return;

    const sessions = parseInt(sessionsPerWeek);
    const weeks = parseInt(commitmentWeeks);
    const totalSessions = sessions * weeks;

    if (totalSessions < 12) {
      setError(`Minimum 12 sessions required. Your selection only provides ${totalSessions} sessions.`);
      return;
    }

    const pricing = basePricing[commitmentWeeks];
    const packageInfo = packageTiers[sessionsPerWeek];
    
    let trainingPrice = 0, coachingPrice = 0, paymentFreqDisplay = '', firstPackageFee = 0, newClientCoachingDiscount = 0, paymentFrequencyDiscount = 0;

    if (paymentFrequency === 'paidInFull') {
      trainingPrice = pricing.paidInFull * sessions;
      paymentFreqDisplay = 'Paid in Full';
    } else if (paymentFrequency === 'monthly') {
      trainingPrice = pricing.monthly * sessions;
      paymentFreqDisplay = 'Monthly';
    } else {
      trainingPrice = (pricing.monthly / 4) * sessions;
      paymentFreqDisplay = 'Weekly';
    }

    if (isFirstPackage === 'yes') {
      firstPackageFee = 250;
      if (coachingTier && coachingTier !== 'none') {
        const coaching = coachingPricing[coachingTier];
        if (paymentFrequency === 'paidInFull') {
          coachingPrice = coaching.weeklyRate * Math.max(0, weeks - 4);
          newClientCoachingDiscount = coaching.weeklyRate * Math.min(4, weeks);
        } else if (paymentFrequency === 'monthly') {
          coachingPrice = 0;
          newClientCoachingDiscount = coaching.weeklyRate * 4;
        } else {
          coachingPrice = 0;
          newClientCoachingDiscount = coaching.weeklyRate;
        }
      }
    } else {
      if (coachingTier && coachingTier !== 'none') {
        const coaching = coachingPricing[coachingTier];
        if (paymentFrequency === 'paidInFull') coachingPrice = coaching.weeklyRate * weeks;
        else if (paymentFrequency === 'monthly') coachingPrice = coaching.weeklyRate * 4;
        else coachingPrice = coaching.weeklyRate;
      }
    }

    let subtotal = trainingPrice + coachingPrice + firstPackageFee;
    let totalPackageValue = paymentFrequency === 'weekly' ? subtotal * weeks : paymentFrequency === 'monthly' ? subtotal * (weeks / 4) : subtotal;

    if (paymentFrequency === 'paidInFull') paymentFrequencyDiscount = totalPackageValue * 0.10;
    else if (paymentFrequency === 'monthly') paymentFrequencyDiscount = totalPackageValue * 0.05;
    
    totalPackageValue -= paymentFrequencyDiscount;
    
    let paymentDiscount = (paymentMethod === 'ach' || paymentMethod === 'zelle') ? totalPackageValue * 0.015 : 0;
    const finalPrice = paymentFrequency === 'paidInFull' ? (totalPackageValue - paymentDiscount) : subtotal;
    const totalFinalPrice = totalPackageValue - paymentDiscount;
    const totalSavings = pricing.savings * sessions + paymentDiscount + newClientCoachingDiscount + paymentFrequencyDiscount;

    setRecommendation({
      packageName: packageInfo.name,
      packageColor: packageInfo.color,
      trainingPrice: trainingPrice.toFixed(2),
      coachingPrice: coachingPrice.toFixed(2),
      firstPackageFee,
      newClientCoachingDiscount: newClientCoachingDiscount.toFixed(2),
      paymentFrequencyDiscount: paymentFrequencyDiscount.toFixed(2),
      subtotal: subtotal.toFixed(2),
      paymentDiscount: paymentDiscount.toFixed(2),
      finalPrice: finalPrice.toFixed(2),
      totalPackageValue: totalFinalPrice.toFixed(2),
      frequency: paymentFreqDisplay,
      weeks, sessionsPerWeek: sessions, totalSessions,
      paymentMethod: paymentMethod === 'ach' ? 'ACH' : paymentMethod === 'zelle' ? 'Zelle/Venmo' : 'Debit/Credit Card',
      hasDiscount: paymentMethod === 'ach' || paymentMethod === 'zelle',
      coachingTier: coachingTier ? coachingPricing[coachingTier].name : 'None',
      totalSavings: totalSavings.toFixed(2),
      isFirstPackage: isFirstPackage === 'yes',
      needsCardOnFile: coachingTier && coachingTier !== 'none'
    });
  };

  useEffect(() => {
    if (sessionsPerWeek && commitmentWeeks && paymentFrequency && paymentMethod && isFirstPackage) {
      if (isFirstPackage === 'yes' && !coachingTier) return;
      calculatePrice();
    }
  }, [sessionsPerWeek, commitmentWeeks, paymentFrequency, paymentMethod, isFirstPackage, coachingTier]);

  const proceedToPayment = () => {
    if (!recommendation) return;
    setStep('payment');
  };

  const submitPaymentInfo = () => {
    if (!useCardOnFile && (!cardNumber || !cvv || !expirationDate || !cardholderName)) {
      setError('Please fill in all payment fields');
      return;
    }
    setError('');
    setStep('agreement');
  };

  const submitAgreement = () => {
    if (!clientName || !signature || !agreedToTerms) {
      setError('Please complete all fields and agree to the terms');
      return;
    }
    setError('');
    if (paymentMethod === 'ach') setStep('ach_choice');
    else setStep('confirmation');
  };

  const submitAchChoice = () => {
    if (!achChoice) { setError('Please select a payment option'); return; }
    setError('');
    setStep('ach_info');
  };

  const submitAchInfo = () => {
    if (!clientRoutingNumber || !clientAccountNumber || !clientBankName || !clientAccountHolderName) {
      setError('Please fill in all banking information'); return;
    }
    setError('');
    setStep('ach_authorization');
  };

  const submitAchAuthorization = () => {
    if (!achAuthSignature || !agreedToAchAuth) {
      setError('Please sign and agree to the authorization'); return;
    }
    setError('');
    setStep('confirmation');
  };

  const formatCardNumber = (v) => {
    const c = v.replace(/\s/g, '');
    const chunks = c.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : c;
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #1f2937 0%, #111827 100%)' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="flex justify-center mb-4">
            <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-2xl">
              <circle cx="50" cy="50" r="48" fill="none" stroke="#6b7280" strokeWidth="2"/>
              <path d="M50 15 L80 75 L20 75 Z" fill="none" stroke="#0891b2" strokeWidth="6" strokeLinejoin="miter"/>
              <path d="M50 28 L70 68 L30 68 Z" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinejoin="miter"/>
              <path d="M50 41 L60 61 L40 61 Z" fill="none" stroke="#6b7280" strokeWidth="6" strokeLinejoin="miter"/>
            </svg>
          </div>
          <p className="text-gray-400 text-xs tracking-widest mb-2">MOTION MUSCLE MINDSET</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2" style={{ letterSpacing: '0.1em' }}>THE FIT CLINIC</h1>
          <p className="text-cyan-400 text-sm sm:text-base">Getting you healthy</p>
        </div>

        {/* Start Page */}
        {step === 'start' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-12 border border-gray-700">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">Where would you like to start?</h2>
            
            <div className="space-y-4 max-w-md mx-auto">
              <button
                onClick={() => setStep('main_goals')}
                className="w-full p-6 rounded-xl border-2 border-cyan-500 bg-cyan-900 bg-opacity-20 hover:bg-opacity-40 transition-all text-left"
              >
                <h3 className="text-xl font-semibold text-white mb-2">Start submitting my preferences</h3>
                <p className="text-gray-400 text-sm">Tell us about your goals so we can personalize your experience</p>
              </button>

              <button
                onClick={() => setStep('calculator')}
                className="w-full p-6 rounded-xl border-2 border-gray-600 bg-gray-900 hover:border-gray-500 transition-all text-left"
              >
                <h3 className="text-xl font-semibold text-white mb-2">Only look at pricing</h3>
                <p className="text-gray-400 text-sm">Skip to our pricing calculator</p>
              </button>
            </div>
          </div>
        )}

        {/* Main Goals Page */}
        {step === 'main_goals' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-12 border border-gray-700">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center">What's most important to you?</h2>
            <p className="text-gray-400 mb-8 text-center text-sm">Select all that apply</p>
            
            <div className="space-y-4 max-w-lg mx-auto">
              {mainGoalOptions.map(({ id, label, subtitle, icon: Icon, color }) => (
                <button
                  key={id}
                  onClick={() => toggleMainGoal(id)}
                  className={`w-full p-5 rounded-xl border-2 transition-all text-left ${
                    mainGoals.includes(id)
                      ? 'bg-opacity-20'
                      : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                  }`}
                  style={mainGoals.includes(id) ? { borderColor: color, backgroundColor: `${color}15` } : {}}
                >
                  <div className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4`} style={{ backgroundColor: `${color}30` }}>
                      <Icon size={24} style={{ color }} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{label}</h3>
                      <p className="text-xs text-gray-400 tracking-wider">{subtitle}</p>
                    </div>
                    {mainGoals.includes(id) && (
                      <CheckCircle className="ml-auto" size={24} style={{ color }} />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <p className="text-gray-500 text-center text-xs mt-6">We will learn a little more on the next page</p>

            {error && (
              <div className="p-4 rounded-lg border-2 border-red-500 bg-red-900 bg-opacity-20 mt-6 max-w-lg mx-auto">
                <p className="text-red-400 text-sm text-center">{error}</p>
              </div>
            )}

            <div className="flex gap-4 max-w-lg mx-auto mt-8">
              <button onClick={() => setStep('start')} className="flex-1 py-4 rounded-lg font-bold bg-gray-700 text-white hover:bg-gray-600 flex items-center justify-center">
                <ArrowLeft className="mr-2" size={20} />Back
              </button>
              <button onClick={submitMainGoals} className="flex-1 py-4 rounded-lg font-bold text-black" style={{ background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' }}>
                Continue<ArrowRight className="ml-2" size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Sub Goals Page */}
        {step === 'subgoals' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-12 border border-gray-700">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center">Where would you like to focus your energy?</h2>
            <p className="text-gray-400 mb-8 text-center text-sm">Select all that apply</p>
            
            <div className="space-y-8 max-w-lg mx-auto">
              {mainGoals.map(goalId => {
                const mainGoal = mainGoalOptions.find(g => g.id === goalId);
                const subs = subGoalOptions[goalId];
                
                return (
                  <div key={goalId}>
                    <h3 className="text-lg font-semibold mb-3 flex items-center" style={{ color: mainGoal.color }}>
                      <mainGoal.icon size={20} className="mr-2" />
                      {mainGoal.label}
                    </h3>
                    <div className="space-y-2">
                      {subs.map(({ id, label, icon: SubIcon }) => (
                        <button
                          key={id}
                          onClick={() => toggleSubGoal(id)}
                          className={`w-full p-4 rounded-lg border-2 transition-all text-left flex items-center ${
                            subGoals.includes(id)
                              ? 'border-cyan-500 bg-cyan-900 bg-opacity-20'
                              : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                          }`}
                        >
                          <SubIcon size={18} className={`mr-3 ${subGoals.includes(id) ? 'text-cyan-400' : 'text-gray-500'}`} />
                          <span className="text-white text-sm">{label}</span>
                          {subGoals.includes(id) && <CheckCircle className="ml-auto text-cyan-400" size={18} />}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Expertise Level */}
              <div className="pt-6 border-t border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-3">Indicate your level of expertise</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {expertiseLevels.map(({ id, label }) => (
                    <button
                      key={id}
                      onClick={() => setExpertiseLevel(id)}
                      className={`py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                        expertiseLevel === id
                          ? 'text-black'
                          : 'bg-gray-900 text-gray-300 border-2 border-gray-700 hover:border-gray-600'
                      }`}
                      style={expertiseLevel === id ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-lg border-2 border-red-500 bg-red-900 bg-opacity-20 mt-6 max-w-lg mx-auto">
                <p className="text-red-400 text-sm text-center">{error}</p>
              </div>
            )}

            <div className="flex gap-4 max-w-lg mx-auto mt-8">
              <button onClick={() => setStep('main_goals')} className="flex-1 py-4 rounded-lg font-bold bg-gray-700 text-white hover:bg-gray-600 flex items-center justify-center">
                <ArrowLeft className="mr-2" size={20} />Back
              </button>
              <button onClick={submitSubGoals} className="flex-1 py-4 rounded-lg font-bold text-black" style={{ background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' }}>
                Continue<ArrowRight className="ml-2" size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Basic Info */}
        {step === 'basic_info' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6">Your Information</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="John Smith"
                  className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number *</label>
                <input type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="(555) 123-4567"
                  className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address *</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="john@example.com"
                  className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Preferred Method of Communication *</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Phone', 'Email', 'Text'].map((method) => (
                    <button key={method} onClick={() => setPreferredCommunication(method)}
                      className={`py-3 px-4 rounded-lg font-medium text-sm ${preferredCommunication === method ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={preferredCommunication === method ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {error && <div className="p-4 rounded-lg border-2 border-red-500 bg-red-900 bg-opacity-20"><p className="text-red-400 text-sm">{error}</p></div>}

              <div className="flex gap-4">
                <button onClick={() => setStep('subgoals')} className="flex-1 py-4 rounded-lg font-bold bg-gray-700 text-white hover:bg-gray-600 flex items-center justify-center">
                  <ArrowLeft className="mr-2" size={20} />Back
                </button>
                <button onClick={submitBasicInfo} className="flex-1 py-4 rounded-lg font-bold text-black" style={{ background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' }}>
                  Continue<ArrowRight className="ml-2" size={20} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Calculator */}
        {step === 'calculator' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-4 sm:p-8 border border-gray-700">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6">Build Your Package</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2"><Users className="inline mr-2" size={18} style={{ color: '#f59e0b' }} />Getting to Know You</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{ value: 'yes', label: 'New Client' }, { value: 'no', label: 'Existing Client' }].map((opt) => (
                    <button key={opt.value} onClick={() => { setIsFirstPackage(opt.value); setCoachingTier(''); }}
                      className={`py-3 px-4 rounded-lg font-medium ${isFirstPackage === opt.value ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={isFirstPackage === opt.value ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      {opt.label}
                    </button>
                  ))}
                </div>
                {isFirstPackage === 'yes' && (
                  <div className="mt-3 p-3 rounded-lg border-2 border-green-500 bg-green-900 bg-opacity-20">
                    <p className="text-green-400 font-semibold text-sm"><Gift className="inline mr-2" size={16} />New Client Special!</p>
                    <p className="text-xs text-gray-300">See offer under coaching level</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2"><Dumbbell className="inline mr-2" size={18} style={{ color: '#0891b2' }} />How Many Times Per Week?</label>
                <div className="grid grid-cols-5 gap-2">
                  {['1', '2', '3', '4', '5'].map((c) => (
                    <button key={c} onClick={() => setSessionsPerWeek(c)}
                      className={`py-3 rounded-lg font-medium ${sessionsPerWeek === c ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={sessionsPerWeek === c ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      <div className="text-lg">{c}x</div>
                      <div className="text-xs opacity-80 hidden sm:block">{packageTiers[c].name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2"><Calendar className="inline mr-2" size={18} style={{ color: '#f59e0b' }} />Commitment Length</label>
                <div className="grid grid-cols-5 gap-2">
                  {['4', '8', '12', '16', '24'].map((w) => (
                    <button key={w} onClick={() => setCommitmentWeeks(w)}
                      className={`py-3 rounded-lg font-medium text-sm ${commitmentWeeks === w ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={commitmentWeeks === w ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      {w} <span className="hidden sm:inline">weeks</span><span className="sm:hidden">wk</span>
                    </button>
                  ))}
                </div>
                {sessionsPerWeek && commitmentWeeks && (
                  <p className="mt-2 text-xs text-gray-400">
                    Total sessions: {parseInt(sessionsPerWeek) * parseInt(commitmentWeeks)}
                    {parseInt(sessionsPerWeek) * parseInt(commitmentWeeks) < 12 && <span className="text-red-400 ml-2">(Minimum 12 required)</span>}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2"><Percent className="inline mr-2" size={18} style={{ color: '#0891b2' }} />Payment Frequency</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: 'weekly', label: 'Weekly', discount: null },
                    { value: 'monthly', label: 'Monthly', discount: '5% discount' },
                    { value: 'paidInFull', label: 'Paid in Full', discount: '10% discount' }
                  ].map((freq) => {
                    const savings = calculatePotentialSavings(freq.value);
                    const showSavings = paymentFrequency === freq.value && savings > 0;
                    return (
                      <button key={freq.value} onClick={() => setPaymentFrequency(freq.value)}
                        className={`py-3 px-4 rounded-lg font-medium ${paymentFrequency === freq.value ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                        style={paymentFrequency === freq.value ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                        <div>{freq.label}</div>
                        {freq.discount && <span className={`block text-xs mt-1 ${showSavings ? 'text-green-900 font-bold' : 'text-green-400'}`}>{showSavings ? `$${savings} savings` : freq.discount}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isFirstPackage && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2"><DollarSign className="inline mr-2" size={18} style={{ color: '#f59e0b' }} />Coaching Level</label>
                  {isFirstPackage === 'yes' && (
                    <div className="mb-4 p-3 rounded-lg border-2 border-green-500 bg-green-900 bg-opacity-20">
                      <p className="text-green-400 font-bold text-center">🎉 Free First 4 Weeks for New Clients!</p>
                      <p className="text-green-300 text-center text-xs">Billing starts week 5</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button onClick={() => setCoachingTier('none')}
                      className={`py-3 px-4 rounded-lg font-medium ${coachingTier === 'none' ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={coachingTier === 'none' ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      <div className="text-sm">No Check-ins</div>
                      <div className="text-xs mt-1 opacity-80">Training only</div>
                    </button>
                    <button onClick={() => setCoachingTier('monthly')}
                      className={`py-3 px-4 rounded-lg font-medium ${coachingTier === 'monthly' ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={coachingTier === 'monthly' ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      <div className="text-sm">Monthly Oversight</div>
                      <div className="text-xs mt-1">{isFirstPackage === 'yes' ? <><span className="line-through text-gray-500">$12/wk</span> <span className="text-green-400 font-bold">FREE 4 wks!</span></> : '$12/week'}</div>
                      {coachingTier === 'monthly' && <div className="text-xs text-yellow-400">*Card on file required</div>}
                    </button>
                    <button onClick={() => setCoachingTier('weekly')}
                      className={`py-3 px-4 rounded-lg font-medium ${coachingTier === 'weekly' ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                      style={coachingTier === 'weekly' ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                      <div className="text-sm">Weekly Check-ins</div>
                      <div className="text-xs mt-1">{isFirstPackage === 'yes' ? <><span className="line-through text-gray-500">$69/wk</span> <span className="text-green-400 font-bold">FREE 4 wks!</span></> : '$69/week'}</div>
                      {coachingTier === 'weekly' && <div className="text-xs text-yellow-400">*Card on file required</div>}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2"><CreditCard className="inline mr-2" size={18} style={{ color: '#f59e0b' }} />Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: 'ach', label: 'ACH', discount: '1.5% discount' },
                    { value: 'zelle', label: 'Zelle/Venmo', discount: '1.5% discount' },
                    { value: 'credit', label: 'Debit/Credit Card' }
                  ].map((m) => {
                    const savings = calculatePaymentMethodSavings();
                    const showSavings = paymentMethod === m.value && savings > 0 && m.discount;
                    return (
                      <button key={m.value} onClick={() => setPaymentMethod(m.value)}
                        className={`py-3 px-4 rounded-lg font-medium ${paymentMethod === m.value ? 'text-black' : 'bg-gray-900 text-gray-300 border-2 border-gray-700'}`}
                        style={paymentMethod === m.value ? { background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' } : {}}>
                        {m.label}
                        {m.discount && <span className={`block text-xs mt-1 ${showSavings ? 'text-green-900 font-bold' : 'text-green-400'}`}>{showSavings ? `$${savings} savings` : m.discount}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && <div className="p-4 rounded-lg border-2 border-red-500 bg-red-900 bg-opacity-20"><p className="text-red-400 text-sm">{error}</p></div>}
            </div>

            {/* Auto-calculated Results */}
            {recommendation && (
              <div className="mt-8 p-4 sm:p-6 bg-gray-900 rounded-xl border-2" style={{ borderColor: recommendation.packageColor }}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">{recommendation.packageName} Package</h3>
                    <p className="text-sm text-gray-400">{recommendation.sessionsPerWeek}x/week • {recommendation.weeks} weeks • {recommendation.totalSessions} sessions</p>
                  </div>
                  <div className="text-right mt-2 sm:mt-0">
                    <p className="text-xs text-gray-400">{recommendation.frequency === 'Weekly' ? 'Per Week' : recommendation.frequency === 'Monthly' ? 'Per Month' : 'Total'}</p>
                    <p className="text-3xl sm:text-4xl font-bold text-white">${recommendation.finalPrice}</p>
                    {(recommendation.frequency === 'Weekly' || recommendation.frequency === 'Monthly') && (
                      <p className="text-xs text-cyan-400">Total: ${recommendation.totalPackageValue}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1 text-sm border-t border-gray-700 pt-4">
                  <div className="flex justify-between text-gray-300"><span>Training:</span><span>${recommendation.trainingPrice}</span></div>
                  {recommendation.coachingTier !== 'No Check-ins' && recommendation.coachingTier !== 'None' && (
                    <div className="flex justify-between text-gray-300"><span>{recommendation.coachingTier}:</span><span>${recommendation.coachingPrice}</span></div>
                  )}
                  {recommendation.isFirstPackage && <div className="flex justify-between text-gray-300"><span>First Package Fee:</span><span>+$250</span></div>}
                  {parseFloat(recommendation.newClientCoachingDiscount) > 0 && <div className="flex justify-between text-green-400"><span>Free 4 Weeks Coaching:</span><span>-${recommendation.newClientCoachingDiscount}</span></div>}
                  {parseFloat(recommendation.paymentFrequencyDiscount) > 0 && <div className="flex justify-between text-green-400"><span>{recommendation.frequency === 'Paid in Full' ? '10%' : '5%'} Discount:</span><span>-${recommendation.paymentFrequencyDiscount}</span></div>}
                  {recommendation.hasDiscount && <div className="flex justify-between text-green-400"><span>{recommendation.paymentMethod} (1.5%):</span><span>-${recommendation.paymentDiscount}</span></div>}
                  {parseFloat(recommendation.totalSavings) > 0 && <div className="flex justify-between text-green-400 font-bold pt-2 border-t border-gray-700"><span>Total Savings:</span><span>${recommendation.totalSavings}</span></div>}
                </div>

                <button onClick={proceedToPayment} className="w-full mt-6 py-4 rounded-lg font-bold text-black flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' }}>
                  Proceed to Checkout<ArrowRight className="ml-2" size={20} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Payment - Always collect card for file */}
        {step === 'payment' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">Payment Information</h2>
            {recommendation?.needsCardOnFile && (paymentMethod === 'ach' || paymentMethod === 'zelle') && (
              <p className="text-yellow-400 text-sm mb-6">Card on file required for coaching subscription</p>
            )}
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Cardholder Name</label>
                <input type="text" value={cardholderName} onChange={(e) => setCardholderName(e.target.value)} placeholder="John Smith"
                  className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Card Number</label>
                <input type="text" value={cardNumber} onChange={(e) => { const v = e.target.value.replace(/\s/g, ''); if (/^\d*$/.test(v) && v.length <= 16) setCardNumber(formatCardNumber(v)); }}
                  placeholder="1234 5678 9012 3456" maxLength="19" className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Expiration Date</label>
                  <input type="text" value={expirationDate} onChange={(e) => { let v = e.target.value.replace(/\D/g, ''); if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2, 4); setExpirationDate(v); }}
                    placeholder="MM/YY" maxLength="5" className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">CVV</label>
                  <input type="text" value={cvv} onChange={(e) => { const v = e.target.value.replace(/\D/g, ''); if (v.length <= 4) setCvv(v); }}
                    placeholder="123" maxLength="4" className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
                </div>
              </div>

              {error && <div className="p-4 rounded-lg border-2 border-red-500 bg-red-900 bg-opacity-20"><p className="text-red-400 text-sm">{error}</p></div>}

              <div className="flex gap-4">
                <button onClick={() => setStep('calculator')} className="flex-1 py-4 rounded-lg font-bold bg-gray-700 text-white hover:bg-gray-600 flex items-center justify-center">
                  <ArrowLeft className="mr-2" size={20} />Back
                </button>
                <button onClick={submitPaymentInfo} className="flex-1 py-4 rounded-lg font-bold text-black" style={{ background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' }}>
                  Continue<ArrowRight className="ml-2" size={20} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation */}
        {step === 'confirmation' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 sm:p-12 border-2 border-green-500 text-center">
            <CheckCircle size={64} className="text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Thank You, {fullName || clientName}!</h2>
            <p className="text-xl text-gray-300 mb-8">Your registration is complete</p>

            <div className="bg-gray-900 rounded-lg p-6 mb-8 max-w-xl mx-auto">
              <p className="text-cyan-400 font-medium mb-4">
                You will receive a copy of your responses by {preferredCommunication || 'email'} at {preferredCommunication === 'Email' ? email : preferredCommunication === 'Phone' || preferredCommunication === 'Text' ? phoneNumber : email}
              </p>
              <p className="text-gray-400 text-sm">A team member will reach out within 24 hours to begin your onboarding.</p>
            </div>

            <div className="text-gray-400 text-sm">
              <p>Questions? Contact us:</p>
              <p className="mt-2"><a href="tel:4088913101" className="text-cyan-400 font-medium">(408) 891-3101</a> (call/text)</p>
              <p><a href="mailto:mike@fitclinic.io" className="text-amber-400 font-medium">mike@fitclinic.io</a></p>
            </div>
          </div>
        )}

        {/* Agreement step would go here - abbreviated for space */}
        {step === 'agreement' && (
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-8 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-6">Service Agreement</h2>
            <div className="bg-gray-900 rounded-lg p-4 mb-6 max-h-64 overflow-y-auto text-sm text-gray-300">
              <p className="mb-4">By signing this agreement, you acknowledge the terms and conditions of The Fit Clinic including the refund policy (72 hours), liability waiver, and cancellation policy (12 hour notice).</p>
              <p>Sessions must be used within your billing cycle for EFT packages or within 90 days of program end for PIF packages.</p>
            </div>
            <div className="space-y-4">
              <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Full Name"
                className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4" />
              <input type="text" value={signature} onChange={(e) => setSignature(e.target.value)} placeholder="Type your name as signature"
                className="w-full bg-gray-900 border border-gray-600 text-white rounded-lg py-3 px-4 italic" style={{ fontFamily: 'cursive' }} />
              <label className="flex items-start"><input type="checkbox" checked={agreedToTerms} onChange={(e) => setAgreedToTerms(e.target.checked)} className="w-5 h-5 mt-0.5 mr-3" />
                <span className="text-gray-300 text-sm">I agree to the terms and conditions</span></label>
            </div>
            {error && <div className="p-4 rounded-lg border-2 border-red-500 bg-red-900 bg-opacity-20 mt-4"><p className="text-red-400 text-sm">{error}</p></div>}
            <div className="flex gap-4 mt-6">
              <button onClick={() => setStep('payment')} className="flex-1 py-4 rounded-lg font-bold bg-gray-700 text-white"><ArrowLeft className="inline mr-2" size={20} />Back</button>
              <button onClick={submitAgreement} className="flex-1 py-4 rounded-lg font-bold text-black" style={{ background: 'linear-gradient(135deg, #0891b2 0%, #f59e0b 100%)' }}>Finish<CheckCircle className="inline ml-2" size={20} /></button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default FitClinicPricing;