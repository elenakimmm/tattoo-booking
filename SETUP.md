# 🎨 Tattoo Booking Form - Setup Guide

A modern, bold tattoo booking form with electric blue + neon pink aesthetic, built with Next.js and deployed on Vercel.

## 🚀 Quick Start

### 1. Get a Resend API Key
- Go to [resend.com](https://resend.com)
- Sign up for a free account
- Go to API Keys and create a new API key
- Copy the key

### 2. Set Up Environment Variables
- Create a `.env.local` file in the project root
- Add your Resend API key:
```bash
RESEND_API_KEY=your_key_here
```

### 3. Run Locally
```bash
npm install
npm run dev
```
Visit `http://localhost:3000`

## 🌐 Deploy to Vercel

### Step 1: Push to GitHub
```bash
cd /Users/elena/tattoo-booking
git add .
git commit -m "Initial tattoo booking form setup"
git remote add origin https://github.com/yourusername/tattoo-booking.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Add Environment Variables:
   - Name: `RESEND_API_KEY`
   - Value: Your Resend API key from step 1
5. Click "Deploy"

**That's it!** Your form is now live.

## 📝 Form Features

✅ **All Booking Form Fields:**
- Client information (name, phone, email, city)
- Appointment date/time pickers (preferred + alternative)
- Preferred appointment days selection
- Tattoo details (size, color, placement)
- Tattoo ideas description
- 5 reference image uploads
- Medical information field
- Terms & conditions acceptance

✅ **Design Features:**
- Electric blue + neon pink aesthetic
- Fully responsive (mobile, tablet, desktop)
- Form validation with helpful error messages
- Phone number auto-formatting
- Animated background elements
- Gradient buttons with hover effects

✅ **Backend Features:**
- File upload handling (up to 5 reference images)
- Automatic email to lanena0194@gmail.com with:
  - All form data formatted nicely
  - All uploaded images as attachments
  - Professional HTML email template
- Confirmation email to client
- Error handling and validation

## 🔧 Configuration

### Change Email Recipient
Edit `/app/api/submit-booking/route.ts`:
```typescript
to: 'lanena0194@gmail.com', // Change this email
```

### Customize Form Fields
Edit `/app/page.tsx` to add/remove form fields.

### Customize Colors
The form uses Tailwind CSS classes. Main colors:
- Background: `bg-blue-600`, `bg-blue-700`, `bg-blue-900`
- Accent: `text-pink-500`, `text-pink-400`, `text-rose-500`

### Change Email Templates
Edit the HTML templates in `/app/api/submit-booking/route.ts`

## 📧 Email Testing

Before going live, test your emails:
1. Fill out the form with a test email
2. Check:
   - ✅ Email received at lanena0194@gmail.com
   - ✅ All form data is correct
   - ✅ Images are attached
   - ✅ Confirmation email received by client

## ⚠️ Important Notes

1. **Spam Folder:** Clients should check spam/junk for your response emails
2. **File Size:** Maximum 10MB per image file
3. **Email Limits:** Resend free tier has a limit of 100 emails per day
4. **CORS:** Form works from any domain once deployed on Vercel

## 🆘 Troubleshooting

**Form submissions failing?**
- Check that RESEND_API_KEY is set in Vercel environment variables
- Verify the API key is valid and not expired

**Emails not received?**
- Check the email address is correct in the API route
- Check spam/junk folders
- Verify Resend account is in good standing

**Images not uploading?**
- Ensure files are under 10MB
- Check that browser allows file uploads
- Verify form is being submitted via POST

## 📱 Mobile Responsiveness

The form is fully responsive and tested on:
- ✅ iPhone (375px)
- ✅ iPad (768px)
- ✅ Desktop (1200px+)

## 🎨 Customization Tips

1. **Change fonts:** Update Tailwind font classes (currently using defaults)
2. **Adjust spacing:** Modify `p-` and `m-` Tailwind classes
3. **Add fields:** Copy an existing field section and modify
4. **Change colors:** Update gradient colors and Tailwind color classes
5. **Add logo:** Add an image in the header section

## 🔐 Privacy & Security

- No passwords stored
- Images deleted from Resend after 7 days
- Form data not stored in database (only emailed)
- HTTPS enforced by Vercel
- Form validation prevents injection attacks

## 📊 Analytics

To track form submissions, you can:
1. Add Google Analytics to the form
2. Set up webhook with Zapier
3. Use Resend's email logs to track delivery

---

**Need help?** Email lanena0194@gmail.com or check the troubleshooting section above.
