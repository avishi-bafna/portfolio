import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../ThemeContext';
import { fadeIn, staggerContainer } from '../utils/motion';
import { logo, light, dark } from '../assets';
import { navLinks } from '../constants';
import style from './styles/navbar.module.css';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [active, setActive] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setOpen] = useState(false);

    const navRef = useRef(null);

    const handleMenuClick = () => {
        setOpen((prev) => !prev);
    };

    const closeMenu = () => setOpen(false);

    const isExternalLink = (url = '') =>
        /^https?:\/\//i.test(url) || url.startsWith('mailto:') || url.startsWith('tel:');

    const getTargetId = (urlOrId = '') => {
        if (!urlOrId) return '';

        // If it's already like "#about"
        if (urlOrId.startsWith('#')) return urlOrId.slice(1);

        // If it's like "/#about" or "/portfolio/#about"
        const hashIndex = urlOrId.indexOf('#');
        if (hashIndex !== -1) return urlOrId.slice(hashIndex + 1);

        // If it's like "about" or "/about"
        return urlOrId.replace(/^\//, '');
    };

    const scrollToTarget = (target) => {
        const id = getTargetId(target);

        // Treat "home" (or empty) as top
        if (!id || id === 'home' || id === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        const el = document.getElementById(id);
        if (!el) return;

        const navH = navRef.current?.offsetHeight ?? 80;
        const y = el.getBoundingClientRect().top + window.scrollY - navH;

        window.scrollTo({ top: y, behavior: 'smooth' });
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset;
            setScrolled(scrollTop > 780);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const renderLink = (link, index, isMobile = false) => {
        const targetId = getTargetId(link.url) || link.id || '';
        const safeInternalHref = targetId ? `#${targetId}` : '#home';

        // External links: keep normal behavior
        if (isExternalLink(link.url)) {
            if (isMobile) {
                return (
                    <motion.a
                        href={link.url}
                        className={style.mobile_font}
                        variants={fadeIn('right', '', index * 0.2, 1)}
                        initial="hidden"
                        whileInView="show"
                        onClick={() => {
                            setActive(link.name);
                            closeMenu();
                        }}
                    >
                        {link.name}
                    </motion.a>
                );
            }

            return (
                <a
                    href={link.url}
                    className={style.font}
                    onClick={() => setActive(link.name)}
                >
                    {link.name}
                </a>
            );
        }

        // Internal section links: smooth scroll + close menu
        if (isMobile) {
            return (
                <motion.a
                    href={safeInternalHref}
                    className={style.mobile_font}
                    variants={fadeIn('right', '', index * 0.2, 1)}
                    initial="hidden"
                    whileInView="show"
                    onClick={(e) => {
                        e.preventDefault();
                        setActive(link.name);
                        closeMenu();
                        scrollToTarget(link.url || link.id || targetId);
                    }}
                >
                    {link.name}
                </motion.a>
            );
        }

        return (
            <a
                href={safeInternalHref}
                className={style.font}
                onClick={(e) => {
                    e.preventDefault();
                    setActive(link.name);
                    scrollToTarget(link.url || link.id || targetId);
                }}
            >
                {link.name}
            </a>
        );
    };

    return (
        <div className={style.navbar_container}>
            <nav ref={navRef} className={`${style.navbar} ${scrolled ? 'fixed' : ''}`}>
                <motion.button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    whileHover={{
                        scale: 1.12,
                        backgroundColor: 'var(--dark-blue)',
                        transition: { type: 'spring', damping: 20, stiffness: 300 },
                    }}
                    className={style.logo_btn}
                >
                    <img src={logo} alt="My logo" className={style.logo} loading="lazy" />
                </motion.button>

                {/* desktop navlink */}
                <ul className={style.navlink}>
                    {navLinks.map((link, index) => (
                        <li
                            key={link.id}
                            className={active === link.name ? `${style.active}` : null}
                        >
                            {renderLink(link, index, false)}
                        </li>
                    ))}

                    <li>
                        <button
                            type="button"
                            className={style.theme_btn}
                            onClick={toggleTheme}
                        >
                            {theme === 'light' ? (
                                <img src={light} className={style.theme_img} alt="light theme" loading="lazy" />
                            ) : (
                                <img src={dark} className={style.theme_img} alt="dark theme" loading="lazy" />
                            )}
                        </button>
                    </li>
                </ul>

                {/* hamburger menu */}
                <div
                    className={style.hamburger}
                    onClick={handleMenuClick}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleMenuClick();
                    }}
                    role="button"
                    tabIndex={0}
                >
                    <span className={`${style.line} ${isOpen ? style.open : ''}`} />
                    <span className={`${style.line} ${isOpen ? style.open : ''}`} />
                    <span className={`${style.line} ${isOpen ? style.open : ''}`} />
                </div>

                {/* mobile menu */}
                <motion.ul
                    variants={staggerContainer()}
                    initial="hidden"
                    animate={isOpen ? 'show' : 'hidden'}
                    className={`${style.mobilemenu} ${isOpen ? 'h-screen opacity-100' : 'h-0'}`}
                >
                    <li>
                        <button
                            type="button"
                            className={`${style.theme_btn} mt-[130px]`}
                            onClick={toggleTheme}
                        >
                            {theme === 'light' ? (
                                <img src={light} className={style.theme_img} alt="light theme" loading="lazy" />
                            ) : (
                                <img src={dark} className={style.theme_img} alt="dark theme" loading="lazy" />
                            )}
                        </button>
                    </li>

                    {navLinks.map((link, index) => (
                        <li
                            key={link.id}
                            className={active === link.name ? style.active : null}
                        >
                            {renderLink(link, index, true)}
                        </li>
                    ))}
                </motion.ul>
            </nav>
        </div>
    );
};

export default Navbar;