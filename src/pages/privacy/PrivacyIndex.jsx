import React from 'react'
import PolicyLayout from '../../components/pages/policy/PolicyLayout'
import { PrivacyData } from '../../dummyData/PolicyData'

const PrivacyIndex = () => {
  return (
    <PolicyLayout
      title='Privacy Policy'
      intro='Your privacy is important to us. This page explains what information e-shop collects, how we use it and the choices you have.'
      sections={PrivacyData}
    />
  )
}

export default PrivacyIndex