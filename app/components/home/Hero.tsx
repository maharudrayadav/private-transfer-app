'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX, Play, Pause, ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';
import LocationAutocomplete from '../../booking/LocationAutocomplete';
import { LUXURY_EASE } from '../MotionPrimitives';

export default function Hero() {
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };
  const [dateDisplay, setDateDisplay] = useState('');
  const [rawDate, setRawDate] = useState('');
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);
  const [timeDisplay, setTimeDisplay] = useState('');

  // Get current local date and time
  const now = new Date();
  const today = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
  const currentTime = now.toTimeString().slice(0, 5);

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (rawDate === today && val < currentTime) {
      triggerPopup('Journey time cannot be in the past. Please select a future time.');
      setTimeDisplay('');
      if (timeInputRef.current) timeInputRef.current.value = '';
      return;
    }
    setTimeDisplay(val);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value; // YYYY-MM-DD
    if (!val) {
      setRawDate('');
      setDateDisplay('');
      return;
    }
    if (val < today) {
      triggerPopup('Journey date cannot be in the past. Please select today or a future date.');
      setRawDate('');
      setDateDisplay('');
      if (dateInputRef.current) dateInputRef.current.value = '';
      return;
    }
    setRawDate(val);
    const [y, m, d] = val.split('-');
    setDateDisplay(`${d} / ${m} / ${y}`);

    // If date changed to today and selected time is in the past, reset time
    if (val === today && timeDisplay && timeDisplay < currentTime) {
      setTimeDisplay('');
      if (timeInputRef.current) timeInputRef.current.value = '';
    }
  };

  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState('');

  const triggerPopup = (msg: string) => {
    setPopupMsg(msg);
    setShowPopup(true);
  };

  const handleSearch = () => {
    if (!pickup || !dropoff) {
      triggerPopup('Please enter both pickup and drop-off locations');
      return;
    }

    if (!dateDisplay || !rawDate) {
      triggerPopup('Please select a journey date');
      return;
    }

    if (rawDate < today) {
      triggerPopup('Journey date cannot be in the past');
      return;
    }

    const timeVal = timeInputRef.current?.value || timeDisplay;
    if (!timeVal) {
      triggerPopup('Please select a journey time');
      return;
    }

    if (rawDate === today && timeVal < currentTime) {
      triggerPopup('Journey time cannot be in the past');
      return;
    }
    
    // Store search details for the results section
    const searchParams = {
      pickup,
      dropoff,
      date: dateDisplay,
      time: timeVal
    };
    sessionStorage.setItem('lastSearch', JSON.stringify(searchParams));

    // Navigate to booking page
    router.push('/booking');
  };

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.heroBackdrop} aria-hidden="true">
        <div className={`${styles.ambientOrb} ${styles.orbPrimary}`} />
        <div className={`${styles.ambientOrb} ${styles.orbAccent}`} />
        <div className={styles.ambientGrid} />
      </div>

      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroTextContent}>
          <motion.div
            className={styles.heroBadge}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: LUXURY_EASE }}
          >
            <span className={styles.badgeDot} />
            <span>Ireland&apos;s Premier Chauffeur Experience</span>
          </motion.div>

          <h1 className={styles.title}>
            <span className={styles.lineMask}>
              <motion.span
                className={styles.lineInner}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.22, ease: LUXURY_EASE }}
              >
                Private Chauffeur
              </motion.span>
            </span>
            <span className={styles.lineMask}>
              <motion.span
                className={styles.lineInner}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.34, ease: LUXURY_EASE }}
              >
                <span>Transfers</span> Ireland
              </motion.span>
            </span>
          </h1>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: LUXURY_EASE }}
          >
            Experience luxury travel with Ireland&apos;s premier chauffeur service.
            Reliable, professional, and tailored to your journey.
          </motion.p>

          <motion.div
            className={styles.bookingBar}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.52, ease: LUXURY_EASE }}
          >
            <div className={styles.barFields}>
              <div className={styles.rowFields}>
                <div className={styles.barField}>
                  <LocationAutocomplete 
                    id="hero-from"
                    label="From"
                    placeholder="Pickup"
                    onSelect={setPickup}
                    variant="light"
                  />
                </div>
                <div className={styles.barField}>
                  <LocationAutocomplete 
                    id="hero-to"
                    label="To"
                    placeholder="Dropoff"
                    onSelect={setDropoff}
                    variant="light"
                  />
                </div>
              </div>

              <div className={styles.rowFields}>
                <div className={styles.barField} onClick={() => dateInputRef.current?.showPicker()}>
                  <label>Date</label>
                  <div className={styles.inputWithFormat}>
                    <input 
                      type="text" 
                      readOnly 
                      placeholder="DD/MM/YY" 
                      value={dateDisplay}
                    />
                    <input 
                      type="date" 
                      ref={dateInputRef}
                      className={styles.hiddenDateInput}
                      onChange={handleDateChange}
                      min={today}
                      value={rawDate}
                    />
                  </div>
                </div>

                <div className={styles.barField} onClick={() => { try { timeInputRef.current?.showPicker(); } catch(e){} }}>
                  <label>Time</label>
                  <div className={styles.inputWithFormat}>
                    <input 
                      type="text" 
                      readOnly 
                      placeholder="HH:MM" 
                      value={timeDisplay}
                    />
                    <input 
                      type="time" 
                      ref={timeInputRef} 
                      className={styles.hiddenDateInput} 
                      onChange={handleTimeChange}
                      min={rawDate === today ? currentTime : undefined}
                      value={timeDisplay}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.barAction}>
                <motion.button
                  className={styles.searchBtn}
                  onClick={handleSearch}
                  whileHover={{ y: -2, boxShadow: '0 12px 26px rgba(15, 76, 58, 0.28)' }}
                  whileTap={{ scale: 0.985 }}
                >
                  <span>Get Quote</span>
                  <ArrowRight size={17} strokeWidth={2.2} className={styles.btnArrow} />
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div
            className={styles.heroActions}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62, ease: LUXURY_EASE }}
          >
            <Link href="/services" className="btn-outline">View Services</Link>
          </motion.div>
        </div>

        <motion.div
          className={styles.heroMediaStage}
          style={{ y: mediaY }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: LUXURY_EASE }}
            style={{ position: 'relative' }}
          >
            <div className={styles.mediaGlow} aria-hidden="true" />
            <div className={styles.heroImageContainer}>
              <video
                ref={videoRef}
                src="/hero-video.mp4"
                poster="/hero_fresh.png"
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                aria-label="Private Chauffeur Ireland scenic journey banner video"
                className={styles.heroVideo}
              />
              <div className={styles.videoScrim} aria-hidden="true" />
              <div className={styles.videoTag}>
                <span className={styles.videoTagDot} />
                <span>Bespoke Chauffeur Fleet</span>
              </div>
              <div className={styles.videoControls}>
                <motion.button
                  type="button"
                  onClick={togglePlay}
                  className={styles.videoControlBtn}
                  aria-label={isPaused ? 'Play banner video' : 'Pause banner video'}
                  title={isPaused ? 'Play video' : 'Pause video'}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {isPaused ? <Play size={15} /> : <Pause size={15} />}
                </motion.button>
                <motion.button
                  type="button"
                  onClick={toggleMute}
                  className={styles.videoControlBtn}
                  aria-label={isMuted ? 'Unmute banner video' : 'Mute banner video'}
                  title={isMuted ? 'Unmute audio' : 'Mute audio'}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {showPopup && (
        <div className={styles.customAlertOverlay}>
          <div className={styles.customAlertBox}>
            <p>{popupMsg}</p>
            <button onClick={() => setShowPopup(false)}>OK</button>
          </div>
        </div>
      )}
    </section>
  );
}
