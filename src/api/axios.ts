import axios from "axios";
import { toast } from "react-toastify";

/**
 * 세션 만료 처리
 * - 401: 로그인 세션/GitHub 토큰이 유효하지 않음 → 홈으로 이동해 재로그인 유도
 * - 403(권한 부족), 네트워크 오류 등은 로그인 상태와 무관하므로 각 호출부에서 에러로 처리한다.
 *   (백엔드는 미인증 API 요청에 OAuth 리다이렉트 대신 401을 반환한다)
 */
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname !== '/') {
      toast.warning('세션이 만료되었습니다. 다시 로그인해주세요.', {
        toastId: 'session-expired',
      });
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);
export default axios;
