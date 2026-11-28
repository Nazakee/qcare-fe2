import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { GoogleLogin } from '@react-oauth/google';
import { showToast } from '../features/ui/uiSlice';
import { loginGooglePasien } from '../features/auth/authSlice';
import logoQCare from '../assets/logo-qcare.png';

// Kerangka layar Login & Registrasi.
export default function AuthLayout({ tagline, children, footer }) {
  return (
    <div className="auth-page">
      <div className="auth-column">
        <div className="auth-tagline">
          <img src={logoQCare} alt="QCare" className="auth-logo" width="148" height="57" />
          <p className="auth-tagline-title">{tagline}</p>
          <p className="auth-tagline-sub">Temukan Layanan Kesehatan</p>
        </div>
        {children}
        {footer && <div className="auth-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function AuthSwitch({ text, linkText, to, state }) {
  return (
    <p className="auth-switch">
      {text}{' '}
      <Link to={to} state={state}>
        {linkText}
      </Link>
    </p>
  );
}

export function GoogleAlternative() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleGoogleSuccess = async (credentialResponse) => {
    if (!credentialResponse.credential) {
      dispatch(showToast('Google tidak memberikan ID Token.', 'error'));
      return;
    }

    try {
      const { user } = await dispatch(
        loginGooglePasien(credentialResponse.credential)
      ).unwrap();

      dispatch(showToast(`Selamat datang, ${user.nama_pasien}!`));
      const from = location.state?.from?.pathname || '/';
      navigate(from, { replace: true });
    } catch (error) {
      dispatch(
        showToast(
          error?.message || 'Login dengan Google gagal. Silakan coba lagi.',
          'error'
        )
      );
    }
  };

    return (
      <div className="auth-alt">
        <p className="auth-alt-label">atau masuk dengan</p>
        <div className="btn-google">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => {
              dispatch(showToast('Proses autentikasi Google gagal.', 'error'));
            }}
            text="continue_with"
            shape="rectangular"
            size="large"
            width="340"
            theme="outline"
            useOneTap={false}
          />
        </div>
      </div>
    );
}
