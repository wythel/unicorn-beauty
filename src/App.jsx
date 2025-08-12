import { useState } from 'react';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import './App.css';
import {
  Box,
  Typography,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Paper,
  Alert,
  TextField,
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import InstagramIcon from '@mui/icons-material/Instagram';

function App() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedService, setSelectedService] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

    return (
      <Box sx={{ minHeight: '100vh'}}>
        {/* Facebook-style cover banner */}
        <Box sx={{ position: 'relative', width: '100vw', left: '50%', right: '50%', ml: '-50vw', mr: '-50vw', height: 220, background: 'linear-gradient(90deg, #ffb6d5 60%, #ff69b4 100%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', mb: 4 }}>
          <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, mb: 3, textShadow: '0 2px 8px rgba(0,0,0,0.18)' }}>
            Unicorn Beauty Salon
          </Typography>
        </Box>
        <Box sx={{ maxWidth: 400, mx: 'auto', mt: 0 }}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
              <CalendarMonthIcon color="primary" sx={{ fontSize: 36, mr: 1 }} />
              <Typography variant="h5" fontWeight={700}>預約登記</Typography>
            </Box>
            <form onSubmit={handleSubmit} autoComplete="off">
              <TextField
                id="name"
                label="姓名"
                variant="outlined"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                fullWidth
                sx={{ mb: 3 }}
                autoComplete="off"
              />
              <TextField
                id="phone"
                label="聯絡電話"
                variant="outlined"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                required
                fullWidth
                sx={{ mb: 3 }}
                autoComplete="off"
                inputProps={{ pattern: '[0-9]{8,15}' }}
              />
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateTimePicker
                  label="選擇日期和時間"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  minDateTime={new Date()}
                  renderInput={(params) => (
                    <FormControl fullWidth sx={{ mb: 3 }}>
                      <InputLabel>選擇日期和時間</InputLabel>
                      <params.TextField {...params} required fullWidth />
                    </FormControl>
                  )}
                  required
                />
              </LocalizationProvider>
              <Box sx={{ height: 24 }} />
              <FormControl fullWidth sx={{ mb: 3 }} required>
                <InputLabel id="service-label">選擇服務項目</InputLabel>
                <Select
                  labelId="service-label"
                  value={selectedService}
                  label="選擇服務項目"
                  onChange={e => setSelectedService(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="美睫">美睫</MenuItem>
                  <MenuItem value="美妝">美妝</MenuItem>
                </Select>
              </FormControl>
              <Button type="submit" variant="contained" color="primary" fullWidth size="large">送出</Button>
            </form>
            {submitted && (
              <Alert severity="success" sx={{ mt: 4, textAlign: 'center' }}>
                <Typography fontWeight={700}>預約成功！</Typography>
                <div>姓名：{name}</div>
                <div>電話：{phone}</div>
                <div>日期時間：{selectedDate ? selectedDate.toLocaleString() : ''}</div>
                <div>服務項目：{selectedService}</div>
              </Alert>
            )}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button
                variant="outlined"
                color="secondary"
                startIcon={<InstagramIcon />}
                href="https://www.instagram.com/your_instagram_account" // 請替換為實際帳號
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>
    );
}

export default App
