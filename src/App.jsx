import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, Container, Typography } from '@mui/material';
import theme from './theme';
import ButtonSection from './components/sections/ButtonSection';
import NavigationSection from './components/sections/NavigationSection';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 2, md: 4 }
      }}>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 'bold',
                mb: 2
              }}
            >
              UI Test 프로젝트
            </Typography>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ fontSize: { xs: '1rem', md: '1.2rem' } }}
            >
              16개 UI 요소를 순차적으로 추가할 예정입니다
            </Typography>
          </Box>

          {/* UI 섹션들 */}
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            alignItems: 'center'
          }}>
            <ButtonSection />
            <NavigationSection />
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
