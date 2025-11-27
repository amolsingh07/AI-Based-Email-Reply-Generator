// import { useState } from 'react';
// import Container from '@mui/material/Container';
// import Typography from '@mui/material/Typography';
// import Box from '@mui/material/Box';
// import InputLabel from '@mui/material/InputLabel';
// import axios from 'axios';
// import './App.css';
// import TextField from '@mui/material/TextField';
// import FormControl from '@mui/material/FormControl';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';
// import Button from '@mui/material/Button';
// import CircularProgress from '@mui/material/CircularProgress';

// function App() {
//   const [emailContent, setEmailContent] = useState('');
//   const [tone, setTone] = useState('');
//   const [generatedReply, setGeneratedReply] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');


//   const handleSubmit = async () => {
//     setLoading(true);
//     setError('');
//     try{
//       const response = await axios.post("http://localhost:8080/api/email/generate",{
//         emailContent,
//         tone
//       });
//       setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
//     }catch (error){
//       setError('Failed to generate email reply. Please try again');
//       console.error(error);
//     }finally{
//       setLoading(false);
//     }
//   };

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Typography variant="h3" component="h1" gutterBottom>
//         Email Reply Generator
//       </Typography>
//       <Box sx={{mx:3}}>
//         <TextField
//         fullWidth
//         multiline
//         rows={6}
//         variant='outlined'
//         label="Original Email Content"
//         value={emailContent || ''}
//         onChange={(e) => setEmailContent(e.target.value)}
//         sx={{mb:2}}/>

//         <FormControl fullWidth sx={{mb:2}}>
//           <InputLabel>Tone (Optional)</InputLabel>
//           <Select
//           value={tone || ''}
//           label={"Tone (Optional)"}
//           onChange={(e)=> setTone(e.target.value)}>
//             <MenuItem value="">None</MenuItem>
//             <MenuItem value="professional">Professional</MenuItem>
//             <MenuItem value="casual">Casual</MenuItem>
//             <MenuItem value="friendly">Friendly</MenuItem>

            
//           </Select>
//         </FormControl>


//         <Button
//         variant='contained'
//         onClick={handleSubmit}
//         disabled={!emailContent || loading}
//         fullWidth>
//           {loading ? <CircularProgress size={24}/> : "Generate Reply" }
//         </Button>
//       </Box>
     
//      {error && (
//       <Typography color='error' sx={{mb:2}}>
//       {error}
//     </Typography>
//      )}
//      {generatedReply && (
//       <Box sx={{mt:3}}>
//         <Typography variant='h6' gutterBottom>
//           Generated Reply:
//         </Typography>
//         <TextField
//         fullWidth
//         multiline
//         rows={6}
//         variant='outlined'
//         value={generatedReply || '' }
//         inputProps={{readOnly: true}}/>
//         <Button
//         variant='outlined'
//         sx={{mt:2}}
//         onClick={()=>navigator.clipboard.writeText(generatedReply)}>
//           Copy to Clipboard
//         </Button>
//       </Box>
//      )}
//     </Container>
//   );
// }

// export default App;



// import { useState } from 'react';
// import Container from '@mui/material/Container';
// import Typography from '@mui/material/Typography';
// import Box from '@mui/material/Box';
// import InputLabel from '@mui/material/InputLabel';
// import axios from 'axios';
// import './App.css';
// import TextField from '@mui/material/TextField';
// import FormControl from '@mui/material/FormControl';
// import Select from '@mui/material/Select';
// import MenuItem from '@mui/material/MenuItem';
// import Button from '@mui/material/Button';
// import CircularProgress from '@mui/material/CircularProgress';

// // Function to calculate word count
// const getWordCount = (text) => {
//     if (!text) return 0;
//     // Replace newline characters with spaces, then split by any space characters,
//     // and filter out empty strings resulting from multiple spaces.
//     return text.trim().replace(/\n/g, ' ').split(/\s+/).filter(word => word.length > 0).length;
// };

// function App() {
//   const [emailContent, setEmailContent] = useState('');
//   const [tone, setTone] = useState('');
//   const [generatedReply, setGeneratedReply] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');


//   const handleSubmit = async () => {
//     setLoading(true);
//     setError('');
//     try{
//       const response = await axios.post("http://localhost:8080/api/email/generate",{
//         emailContent,
//         tone
//       });
//       setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
//     }catch (error){
//       setError('Failed to generate email reply. Please try again');
//       console.error(error);
//     }finally{
//       setLoading(false);
//     }
//   };
  
//   // Calculate word count for display
//   const wordCount = getWordCount(generatedReply);

//   return (
//     <Container maxWidth="md" sx={{ py: 4 }}>
//       <Typography variant="h3" component="h1" gutterBottom>
//         Email Reply Generator
//       </Typography>
//       <Box sx={{mx:3}}>
//         <TextField
//         fullWidth
//         multiline
//         rows={6}
//         variant='outlined'
//         label="Original Email Content"
//         value={emailContent || ''}
//         onChange={(e) => setEmailContent(e.target.value)}
//         sx={{mb:2}}/>

//         <FormControl fullWidth sx={{mb:2}}>
//           <InputLabel>Tone (Optional)</InputLabel>
//           <Select
//           value={tone || ''}
//           label={"Tone (Optional)"}
//           onChange={(e)=> setTone(e.target.value)}>
//             <MenuItem value="">None</MenuItem>
//             <MenuItem value="professional">Professional</MenuItem>
//             <MenuItem value="casual">Casual</MenuItem>
//             <MenuItem value="friendly">Friendly</MenuItem>
//           </Select>
//         </FormControl>


//         <Button
//         variant='contained'
//         onClick={handleSubmit}
//         disabled={!emailContent || loading}
//         fullWidth>
//           {loading ? <CircularProgress size={24}/> : "Generate Reply" }
//         </Button>
//       </Box>
     
//      {error && (
//       <Typography color='error' sx={{mb:2}}>
//       {error}
//     </Typography>
//      )}
//      {generatedReply && (
//       <Box sx={{mt:3}}>
//         <Typography variant='h6' gutterBottom sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//           <span>Generated Reply:</span>
//           <span style={{ fontSize: '0.8em', color: '#666' }}>Word Count: **{wordCount}**</span>
//         </Typography>
//         <TextField
//         fullWidth
//         multiline
//         rows={6}
//         variant='outlined'
//         value={generatedReply || '' }
//         inputProps={{readOnly: true}}/>
//         <Button
//         variant='outlined'
//         sx={{mt:2}}
//         onClick={()=>navigator.clipboard.writeText(generatedReply)}>
//           Copy to Clipboard
//         </Button>
//       </Box>
//      )}
//     </Container>
//   );
// }

// export default App;
// // Note: The content.js and manifest.json remain unchanged for this word count feature.



import { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import axios from 'axios';
import './App.css';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [wordCount, setWordCount] = useState(0);

  const countWords = (text) => {
    if (!text) return 0;
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.post("http://localhost:8080/api/email/generate", {
        emailContent,
        tone
      });

      const replyText =
        typeof response.data === 'string'
          ? response.data
          : JSON.stringify(response.data);

      setGeneratedReply(replyText);
      setWordCount(countWords(replyText));   // ← NEW

    } catch (error) {
      setError('Failed to generate email reply. Please try again');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>

      <Box sx={{ mx: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          label="Original Email Content"
          value={emailContent || ''}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 2 }}
        />

        <FormControl fullWidth sx={{ mb: 2 }}>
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
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          fullWidth
        >
          {loading ? <CircularProgress size={24} /> : "Generate Reply"}
        </Button>
      </Box>

      {error && (
        <Typography color="error" sx={{ mb: 2 }}>
          {error}
        </Typography>
      )}

      {generatedReply && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Generated Reply:
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            value={generatedReply}
            inputProps={{ readOnly: true }}
          />

          {/* 🔥 Word Count Display */}
          <Typography variant="body2" sx={{ mt: 1 }}>
            Word Count: {wordCount}
          </Typography>

          <Button
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={() => navigator.clipboard.writeText(generatedReply)}
          >
            Copy to Clipboard
          </Button>
        </Box>
      )}
    </Container>
  );
}

export default App;
