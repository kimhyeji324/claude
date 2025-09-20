/**
 * ButtonSection 컴포넌트
 * MUI Button의 다양한 variant와 color를 보여주는 섹션
 *
 * Props:
 * 없음 (자체 완결형 컴포넌트)
 *
 * Example usage:
 * <ButtonSection />
 */
import { Box, Typography, Button, Grid } from '@mui/material';

function ButtonSection() {
  const handleButtonClick = (variant, color) => {
    alert(`${variant} ${color} 버튼이 클릭되었습니다!`);
  };

  const variants = ['contained', 'outlined', 'text'];
  const colors = ['primary', 'secondary', 'error'];

  return (
    <Box sx={{
      width: '100%',
      py: 4,
      px: { xs: 2, md: 3 }
    }}>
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
        Button 섹션
      </Typography>

      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        alignItems: 'center'
      }}>
        {variants.map((variant) => (
          <Box key={variant} sx={{ width: '100%', maxWidth: 600 }}>
            <Typography
              variant="h6"
              sx={{
                mb: 2,
                textAlign: 'center',
                fontSize: { xs: '1rem', md: '1.2rem' },
                textTransform: 'capitalize'
              }}
            >
              {variant} Buttons
            </Typography>

            <Grid container spacing={2} justifyContent="center">
              {colors.map((color) => (
                <Grid size={{ xs: 12, sm: 4 }} key={color}>
                  <Button
                    variant={variant}
                    color={color}
                    onClick={() => handleButtonClick(variant, color)}
                    sx={{
                      width: '100%',
                      py: 1.5,
                      fontSize: { xs: '0.9rem', md: '1rem' }
                    }}
                  >
                    {color}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default ButtonSection;