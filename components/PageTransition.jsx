import {motion} from "framer-motion";
import {PageAnimationParent} from "./PageAnimationParent";
import {PageAnimation} from "./PageAnimation";
import React from "react";

export const PageTransition = () => {
    return (
        <motion.div key={'11'} className="page-loader" exit="exit" animate="anim" variants={PageAnimationParent}
                    initial="init">

            <motion.div key={'22'} variants={PageAnimation} className="vert-loader-bar bar-0"/>
            <motion.div key={'33'} variants={PageAnimation} className="vert-loader-bar bar-1"/>
            <motion.div key={'43'} variants={PageAnimation} className="vert-loader-bar bar-2"/>
            <motion.div key={'54'} variants={PageAnimation} className="vert-loader-bar bar-3"/>
            <motion.div key={'65'} variants={PageAnimation} className="vert-loader-bar bar-4"/>
            <motion.div key={'76'} variants={PageAnimation} className="vert-loader-bar bar-5"/>
        </motion.div>
    )
};