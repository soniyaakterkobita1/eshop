import React from 'react'
import PolicyLayout from '../../components/pages/policy/PolicyLayout'
import { TermsData } from '../../dummyData/PolicyData'

const TermsIndex = () => {
  return (
    <PolicyLayout
      title='Terms & Condition'
      intro='Please read these terms carefully before using e-shop. They explain the rules for using our website and buying our products.'
      sections={TermsData}
    />
  )
}

export default TermsIndex