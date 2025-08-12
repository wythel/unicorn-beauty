import { useState } from 'react';
import i18n from 'i18next';
import { useTranslation, initReactI18next } from 'react-i18next';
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

// i18n 初始化
i18n.use(initReactI18next).init({
  resources: {
    zh: {
      translation: {
        title: 'Unicorn Beauty Salon',
        booking: '預約登記',
        name: '姓名',
        phone: '聯絡電話',
        date: '選擇日期和時間',
        service: '選擇服務項目',
        eyelash: '美睫',
        makeup: '美妝',
        submit: '送出',
        success: '預約成功！',
        result_name: '姓名',
        result_phone: '電話',
        result_date: '日期時間',
        result_service: '服務項目',
        instagram: 'Instagram',
      }
    },
    en: {
      translation: {
        title: 'Unicorn Beauty Salon',
        booking: 'Booking',
        name: 'Name',
        phone: 'Phone',
        date: 'Date & Time',
        service: 'Service',
        eyelash: 'Eyelash',
        makeup: 'Makeup',
        submit: 'Submit',
        success: 'Booking Success!',
        result_name: 'Name',
        result_phone: 'Phone',
        result_date: 'Date & Time',
        result_service: 'Service',
        instagram: 'Instagram',
      }
    }
  },
  lng: 'zh',
  fallbackLng: 'zh',
  interpolation: { escapeValue: false },
});

function App() {
  const { t, i18n } = useTranslation();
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
      <Box sx={{ minHeight: '100vh' }}>
        {/* 語言切換選單 */}
        {/* Facebook-style cover banner with language selector at right-bottom */}
        <Box sx={{ position: 'relative', width: '100vw', left: '50%', right: '50%', ml: '-50vw', mr: '-50vw', height: 220, background: 'linear-gradient(90deg, #ffb6d5 60%, #ff69b4 100%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', mb: 4 }}>

          <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, mb: 3, textShadow: '0 2px 8px rgba(0,0,0,0.18)' }}>
            {t('title')}
          </Typography>
          <Box sx={{ position: 'absolute', right: 32, bottom: 16 }}>
            <Select
              value={i18n.language}
              onChange={e => i18n.changeLanguage(e.target.value)}
              size="small"
              sx={{ bgcolor: 'background.paper', borderRadius: 2 }}
            >
              <MenuItem value="zh">繁體中文</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </Select>
          </Box>
        </Box>
  <Box sx={{ maxWidth: 400, mx: 'auto', mt: 0 }}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
              <CalendarMonthIcon color="primary" sx={{ fontSize: 36, mr: 1 }} />
              <Typography variant="h5" fontWeight={700}>{t('booking')}</Typography>
            </Box>
            <form onSubmit={handleSubmit} autoComplete="off">
              <TextField
                id="name"
                label={t('name')}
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
                label={t('phone')}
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
                  label={t('date')}
                  value={selectedDate}
                  onChange={setSelectedDate}
                  minDateTime={new Date()}
                  renderInput={(params) => (
                    <FormControl fullWidth sx={{ mb: 3 }}>
                      <InputLabel>{t('date')}</InputLabel>
                      <params.TextField {...params} required fullWidth />
                    </FormControl>
                  )}
                  required
                />
              </LocalizationProvider>
              <Box sx={{ height: 24 }} />
              <FormControl fullWidth sx={{ mb: 3 }} required>
                <InputLabel id="service-label">{t('service')}</InputLabel>
                <Select
                  labelId="service-label"
                  value={selectedService}
                  label={t('service')}
                  onChange={e => setSelectedService(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="美睫">{t('eyelash')}</MenuItem>
                  <MenuItem value="美妝">{t('makeup')}</MenuItem>
                </Select>
              </FormControl>
              <Button type="submit" variant="contained" color="primary" fullWidth size="large">{t('submit')}</Button>
            </form>
            {submitted && (
              <Alert severity="success" sx={{ mt: 4, textAlign: 'center' }}>
                <Typography fontWeight={700}>{t('success')}</Typography>
                <div>{t('result_name')}：{name}</div>
                <div>{t('result_phone')}：{phone}</div>
                <div>{t('result_date')}：{selectedDate ? selectedDate.toLocaleString() : ''}</div>
                <div>{t('result_service')}：{selectedService === '美睫' ? t('eyelash') : selectedService === '美妝' ? t('makeup') : selectedService}</div>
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
                {t('instagram')}
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>
    );
}

export default App
