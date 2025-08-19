import { useState } from 'react'
import './App.css'
import { Box, Button, CircularProgress, Container, FormControl, Input, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post("http://localhost:8080/api/email/reply", {
       emailContent,
       tone 
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    } catch (error) {
      setError('Failed to generate eamil reply. Please try again');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
   <Container 
  maxWidth="md" 
  sx={{ py: 6, bgcolor: "grey.100", minHeight: "100vh" }}
>
  {/* Header */}
  <Typography 
    variant="h4" 
    component="h1" 
    gutterBottom
    sx={{ 
      fontWeight: 700, 
      color: "text.primary", 
      textAlign: "center",
      mb: 4 
    }}
  >
    ✉️ Email AI
  </Typography>

  {/* Input Card */}
  <Box 
    sx={{ 
      p: 4, 
      bgcolor: "background.paper", 
      borderRadius: 4, 
      boxShadow: 3, 
      mb: 4 
    }}
  >
    <TextField 
      fullWidth
      multiline
      rows={6}
      variant="outlined"
      placeholder="Paste the email you received..."
      value={emailContent || ''}
      onChange={(e) => setEmailContent(e.target.value)}
      sx={{ mb: 3 }}
    />

    <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel>Tone (Optional)</InputLabel>
      <Select
        value={tone || ''}
        label="Tone (Optional)"
        onChange={(e) => setTone(e.target.value)}
      >
        <MenuItem value="">None</MenuItem>
        <MenuItem value="professional">Professional</MenuItem>
        <MenuItem value="casual">Casual</MenuItem>
        <MenuItem value="friendly">Friendly</MenuItem>
      </Select>
    </FormControl>

    <Button
      variant="contained"
      size="large"
      onClick={handleSubmit}
      disabled={!emailContent || loading}
      fullWidth
      sx={{ 
        py: 1.5, 
        fontWeight: "bold", 
        borderRadius: 3,
        textTransform: "none"
      }}
    >
      {loading ? <CircularProgress size={24}/> : "🚀 Generate Reply"}
    </Button>
  </Box>

  {/* Error */}
  {error && (
    <Typography color="error" sx={{ mt: 2, textAlign: "center" }}>
      {error}
    </Typography>
  )}

  {/* Output Card */}
  {generatedReply && (
    <Box 
      sx={{ 
        p: 4, 
        borderRadius: 4, 
        bgcolor: "background.paper", 
        boxShadow: 2 
      }}
    >
      <Typography 
        variant="h6" 
        gutterBottom 
        sx={{ fontWeight: 600, color: "primary.main" }}
      >
        ✅ Generated Reply
      </Typography>

      <Box
        sx={{ 
          p: 2, 
          bgcolor: "grey.50", 
          borderRadius: 2, 
          fontSize: "1rem",        // normal readable font
          lineHeight: 1.6,         // better spacing like an email
          whiteSpace: "pre-wrap",  // preserves new lines
          mb: 2 
        }}
      >
        {generatedReply}
      </Box>

      <Button
        variant="outlined"
        onClick={() => navigator.clipboard.writeText(generatedReply)}
        sx={{ fontWeight: "bold", borderRadius: 3, textTransform: "none" }}
      >
        📋 Copy to Clipboard
      </Button>
    </Box> 
  )}
</Container>
  )
}

export default App