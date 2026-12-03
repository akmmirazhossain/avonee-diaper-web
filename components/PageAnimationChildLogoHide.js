export const PageAnimationChildLogoHide = {
    init: {
        opacity: 0,
        height: '100vh',
        delay: .4,
        transition: {
            duration: .2,
            // ease: 'easeInOut'
        },
    },
    anim: {
        opacity: 1,
        height: 0,
        delay: 2,
        transition: {
            duration: 1,
            ease: 'easeInOut'
        },
    },
    exit: {
        opacity: 0,
        height: '100vh',
        delay: .4,
        transition: {
            duration: .1,
            // ease: 'easeInOut'
        },
    }
};