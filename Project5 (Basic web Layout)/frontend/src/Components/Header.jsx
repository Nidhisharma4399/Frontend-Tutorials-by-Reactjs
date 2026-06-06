import React from 'react'

export default function Header() {
  return (
    <>
     {/* Header */}
      <Box
        sx={{
          height: '120px',
          width: '100%',
          bgcolor: '#6083efff',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4">Header</Typography>
      </Box>
    </>
  )
}
