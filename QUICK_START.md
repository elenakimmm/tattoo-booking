# 🚀 Quick Start - Deploy Your Tattoo Booking Form in 5 Minutes

## Step 1: Get Your API Key (2 minutes)

1. Go to **[resend.com](https://resend.com)** and sign up (it's free!)
2. Go to **API Keys** in your dashboard
3. Click **Create API Key**
4. Copy your key (looks like: `re_xxxxxxxxxxxxxxxxxxx`)

## Step 2: Configure Environment Variables (1 minute)

Create a file named `.env.local` in your project root (`/Users/elena/tattoo-booking/.env.local`):

```
RESEND_API_KEY=your_key_here
```

Replace `your_key_here` with your actual API key from Step 1.

## Step 3: Test Locally (2 minutes)

```bash
cd /Users/elena/tattoo-booking

# Start the development server
npm run dev
```

Visit **http://localhost:3000** in your browser.

Try filling out the form and submitting. You should receive an email at **lanena0194@gmail.com** with all the booking details and uploaded images.

## Step 4: Deploy to Vercel (Free!)

### Option A: Via GitHub (Easiest)

1. **Initialize Git & Push to GitHub:**
   ```bash
   cd /Users/elena/tattoo-booking
   git add .
   git commit -m "Initial tattoo booking form"
   git remote add origin https://github.com/YOUR_USERNAME/tattoo-booking.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to **[vercel.com](https://vercel.com)**
   - Click **Add New** → **Project**
   - Select your GitHub repo
   - Click **Import**
   - Go to **Environment Variables**
   - Add:
     - Key: `RESEND_API_KEY`
     - Value: Your Resend API key
   - Click **Deploy**

3. **Done!** Your form is now live at `https://tattoo-booking-xxx.vercel.app`

### Option B: Direct Deploy (No GitHub needed)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   cd /Users/elena/tattoo-booking
   vercel
   ```

3. When prompted, add the environment variable `RESEND_API_KEY`

4. Your form goes live instantly!

## ✅ Verification Checklist

After deploying, test these:

- [ ] Form loads at your Vercel URL
- [ ] Can fill all fields without errors
- [ ] Phone number auto-formats to (000) 000-0000
- [ ] Can upload image files
- [ ] Form submits without errors
- [ ] Email received at lanena0194@gmail.com
- [ ] Email contains all form data
- [ ] Images are attached to email
- [ ] Client receives confirmation email

## 🎨 What You Get

✨ **Beautiful Form With:**
- Electric blue + neon pink modern design
- Fully responsive (works on mobile, tablet, desktop)
- 5 reference image uploads
- Professional email notifications
- Form validation
- Auto phone number formatting
- Animated gradient buttons
- Terms & conditions acceptance

📧 **Email Features:**
- Formatted HTML emails
- All form data included
- Reference images as attachments
- Automatic client confirmation emails
- Professional templates

## 🔧 Customize Later

**Change the email recipient?**
Edit `/app/api/submit-booking/route.ts` line 60:
```typescript
to: 'lanena0194@gmail.com', // Change this
```

**Customize colors?**
Edit `/app/page.tsx` - look for Tailwind color classes like:
- `bg-blue-600` (background)
- `text-pink-500` (neon accent)
- `bg-gradient-to-r from-pink-500...` (gradients)

**Add or remove form fields?**
Edit `/app/page.tsx` to add/remove input fields

**Change email template?**
Edit `/app/api/submit-booking/route.ts` - the HTML email templates

## 💬 Support

- **Resend Issues?** Check [resend.com/docs](https://resend.com/docs)
- **Vercel Issues?** Check [vercel.com/docs](https://vercel.com/docs)
- **Form Issues?** Check the browser console for errors

## 🆘 Common Issues

**"RESEND_API_KEY is missing"**
→ Make sure you added the environment variable to Vercel

**"Form submissions not working"**
→ Check that your Resend API key is valid and not expired

**"Emails going to spam"**
→ This is normal for new domains. Clients should check spam/junk folder.

---

**That's it!** Your professional tattoo booking form is ready to use. 🎨✨

Questions? Email lanena0194@gmail.com
