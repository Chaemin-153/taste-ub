import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainPage from './pages/MainPage';

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      {/* 메인 페이지 */}
      <Route path="/" element={<MainPage />} />
      {/* 검색 페이지 */}
      {/* <Route path="/search" element={<SearchPage />} /> */}
      {/* 장소 상세 페이지 */}
      {/* <Route path="/place/:placeId" element={<PlaceDatailPage />} /> */}
      {/* 저장 페이지 */}
      {/* <Route path="/favorites" element={<FavoritesPage />} /> */}
      {/* 마이 페이지 */}
      {/* <Route path="/mypage" element={<MyPage />} /> */}
      {/* 로그인 */}
      {/* <Route path="/auth/login" element={<LoginPage />} /> */}
      {/* 회원가입 */}
      {/* <Route path="/auth/signup" element={<SignupPage />} /> */}
      {/* Not Found */}
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
