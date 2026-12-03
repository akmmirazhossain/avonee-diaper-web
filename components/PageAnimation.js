export const PageAnimation = {
    init: {
        height: "100%",
        top: 0,
        bottom: 'auto',
        transition: {
            duration: .8,
            ease: 'easeInOut'
        },
    },
    anim: {
        height: "0%",
        bottom: 0,
        top: 'auto',
        // delay: 5,
        transition: {
            duration: 1,
            ease: 'easeInOut',
            delayChildren: .4,
            // staggerChildren: 1
        },
    },
    exit: {
        height: "100%",
        top: 0,
        bottom: 'auto',
        transition: {
            duration: .8,
            delayChildren: .4,
            // staggerChildren: 1
        },
    }
};