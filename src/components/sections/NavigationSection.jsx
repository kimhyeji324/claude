/**
 * NavigationSection 컴포넌트
 * Flexbox를 사용한 모던 네비게이션 바
 *
 * Props:
 * 없음 (자체 완결형 컴포넌트)
 *
 * Example usage:
 * <NavigationSection />
 */
import { Box, Typography } from '@mui/material';

function NavigationSection() {
  const menuItems = ['홈', '소개', '상품', '연락처', '설정'];

  const handleMenuClick = (menu) => {
    alert(`${menu} 메뉴가 클릭되었습니다!`);
  };

  return (
    <Box sx={{ width: '100%', py: 4 }}>
      <Typography
        variant="h4"
        component="h2"
        sx={{
          textAlign: 'center',
          mb: 4,
          fontSize: { xs: '1.5rem', md: '2rem' },
          fontWeight: 'bold'
        }}
      >
        Navigation 섹션
      </Typography>

      {/* 네비게이션 바 */}
      <Box sx={{
        width: '100%',
        height: '60px',
        backgroundColor: '#2d3748',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        px: { xs: 2, md: 4 },
        borderRadius: 1
      }}>
        {/* 로고 박스 */}
        <Box>
          <Typography
            component="div"
            sx={{
              color: 'white',
              fontWeight: 'bold',
              fontSize: '20px',
              cursor: 'pointer',
              '&:hover': {
                opacity: 0.8
              }
            }}
          >
            MyWebsite
          </Typography>
        </Box>

        {/* 메뉴들 박스 */}
        <Box sx={{
          display: 'flex',
          gap: { xs: '10px', md: '15px' },
          alignItems: 'center'
        }}>
          {menuItems.map((menu, index) => (
            <Typography
              key={index}
              component="div"
              onClick={() => handleMenuClick(menu)}
              sx={{
                color: '#a0aec0',
                fontSize: { xs: '14px', md: '16px' },
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': {
                  color: 'white'
                }
              }}
            >
              {menu}
            </Typography>
          ))}
        </Box>
      </Box>

      {/* HTML/CSS 코드 표시 */}
      <Box sx={{ mt: 4, textAlign: 'left' }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          HTML 구조:
        </Typography>
        <Box sx={{
          backgroundColor: '#f7fafc',
          padding: 2,
          borderRadius: 1,
          fontFamily: 'monospace',
          fontSize: '14px',
          overflowX: 'auto',
          border: '1px solid #e2e8f0'
        }}>
          <pre>{`<nav class="navbar">
  <div class="logo">MyWebsite</div>
  <div class="menu">
    <span class="menu-item">홈</span>
    <span class="menu-item">소개</span>
    <span class="menu-item">상품</span>
    <span class="menu-item">연락처</span>
    <span class="menu-item">설정</span>
  </div>
</nav>`}</pre>
        </Box>

        <Typography variant="h6" sx={{ mt: 3, mb: 2, fontWeight: 'bold' }}>
          CSS 스타일:
        </Typography>
        <Box sx={{
          backgroundColor: '#f7fafc',
          padding: 2,
          borderRadius: 1,
          fontFamily: 'monospace',
          fontSize: '14px',
          overflowX: 'auto',
          border: '1px solid #e2e8f0'
        }}>
          <pre>{`.navbar {
  width: 100%;
  height: 60px;
  background-color: #2d3748;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  border-radius: 4px;
}

.logo {
  color: white;
  font-weight: bold;
  font-size: 20px;
  cursor: pointer;
}

.logo:hover {
  opacity: 0.8;
}

.menu {
  display: flex;
  gap: 15px;
  align-items: center;
}

.menu-item {
  color: #a0aec0;
  font-size: 16px;
  cursor: pointer;
  transition: color 0.3s ease;
}

.menu-item:hover {
  color: white;
}`}</pre>
        </Box>
      </Box>
    </Box>
  );
}

export default NavigationSection;