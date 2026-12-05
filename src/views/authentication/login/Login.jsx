import React from 'react'
import { Link } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormCheck,
  CFormInput,
  CFormLabel,
  CInputGroup,
  CInputGroupText,
  CRow,
  CTooltip,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { apple } from 'src/assets/brand/apple'
import { google } from 'src/assets/brand/google'
import { logo } from 'src/assets/brand/logo'
import { eye } from 'src/assets/icons/eye'

const Login = () => {
  const onDemoLogin = (event) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    if (values.get('email') === 'demo@admin.com' && values.get('password') === 'Admin@1234') {
      window.location.hash = '/dashboard'
    } else {
      window.alert('Use the public sample values shown here. No account is created.')
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8} lg={6} xl={5}>
            <div className="d-flex flex-column gap-4">
              <div className="text-center">
                <CIcon icon={logo} height={48} />
              </div>
              <CCard className="p-4">
                <CCardBody className="d-flex flex-column gap-4">
                  <h2 className="h5 text-center mb-0">Admin UI preview</h2>
                  <p role="note" className="small text-center mb-0">
                    Public demo values: <strong>demo@admin.com</strong> / <strong>Admin@1234</strong>.
                    Do not enter personal credentials. No account or backend is connected.
                  </p>
                  <CForm className="row gy-3" onSubmit={onDemoLogin}>
                    <CCol xs={12}>
                      <CFormLabel htmlFor="email">Email address</CFormLabel>
                      <CFormInput
                        id="email"
                        name="email"
                        defaultValue="demo@admin.com"
                        type="email"
                        placeholder="your@email.com"
                        autoComplete="email"
                      />
                    </CCol>
                    <CCol xs={12}>
                      <div className="d-flex justify-content-between">
                        <CFormLabel htmlFor="password">Password</CFormLabel>
                        <Link to="/authentication/reset-password">I forgot password</Link>
                      </div>
                      <CInputGroup>
                        <CFormInput
                          id="password"
                          name="password"
                          defaultValue="Admin@1234"
                          type="password"
                          placeholder="Your password"
                          autoComplete="current-password"
                        />
                        <CInputGroupText>
                          <CTooltip content="Show password">
                            <CButton
                              type="button"
                              color="link"
                              className="p-0 link-secondary"
                              aria-label="Show password"
                            >
                              <CIcon icon={eye} size="sm" />
                            </CButton>
                          </CTooltip>
                        </CInputGroupText>
                      </CInputGroup>
                    </CCol>
                    <CCol xs={12}>
                      <CFormCheck id="rememberMe" label="Remember me on this device" />
                    </CCol>
                    <CCol xs={12}>
                      <CButton color="primary" type="submit" className="w-100">
                        Sign in
                      </CButton>
                    </CCol>
                  </CForm>
                  <div className="position-relative">
                    <hr />
                    <div className="position-absolute top-50 start-50 translate-middle bg-body px-2 text-body-tertiary text-uppercase small">
                      or
                    </div>
                  </div>
                  <CRow>
                    <CCol>
                      <CButton type="button" variant="outline" className="w-100">
                        <CIcon icon={google} className="me-1" />
                        Login with Google
                      </CButton>
                    </CCol>
                    <CCol>
                      <CButton type="button" variant="outline" className="w-100">
                        <CIcon icon={apple} className="me-1" />
                        Login with Apple
                      </CButton>
                    </CCol>
                  </CRow>
                </CCardBody>
              </CCard>
              <div className="text-center text-body-secondary">
                Need an account? <Link to="/authentication/register">Sign up</Link>
              </div>
            </div>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
