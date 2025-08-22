
import bootstrap from '../app/assets/svg/skills/bootstrap.svg';
import c from '../app/assets/svg/skills/c.svg';
import canva from '../app/assets/svg/skills/canva.svg';
import cplusplus from '../app/assets/svg/skills/cplusplus.svg';
import css from '../app/assets/svg/skills/css.svg';
import git from '../app/assets/svg/skills/git.svg';
import html from '../app/assets/svg/skills/html.svg';
import java from '../app/assets/svg/skills/java.svg';
import javascript from '../app/assets/svg/skills/javascript.svg';
import matlab from '../app/assets/svg/skills/matlab.svg';
import microsoftoffice from '../app/assets/svg/skills/microsoftoffice.svg';
import mysql from '../app/assets/svg/skills/mysql.svg';
import numpy from '../app/assets/svg/skills/numpy.svg';
import opencv from '../app/assets/svg/skills/opencv.svg';
import photoshop from '../app/assets/svg/skills/photoshop.svg';
import php from '../app/assets/svg/skills/php.svg';
import premierepro from '../app/assets/svg/skills/premierepro.svg';
import python from '../app/assets/svg/skills/python.svg';
import pytorch from '../app/assets/svg/skills/pytorch.svg';
import tensorflow from '../app/assets/svg/skills/tensorflow.svg';
import pandas from '../app/assets/svg/skills/pandas.svg';
import scikitlearn from '../app/assets/svg/skills/scikit-learn.svg';
import sqlite from '../app/assets/svg/skills/sqlite.svg';
import gradio from '../app/assets/svg/skills/gradio.svg';
import powerbi from '../app/assets/svg/skills/powerbi.svg';
import seaborn from '../app/assets/svg/skills/seaborn.svg';
import matplotlib from '../app/assets/svg/skills/matplotlib.svg';
import plotly from '../app/assets/svg/skills/plotly.svg';
import tableau from '../app/assets/svg/skills/tableau.svg';
import msexcel from '../app/assets/svg/skills/msexcel.svg';
import dbms from '../app/assets/svg/skills/dbms.svg';
import vscode from '../app/assets/svg/skills/vscode.svg';
import github from '../app/assets/svg/skills/github.svg';
import streamlit from '../app/assets/svg/skills/streamlit.svg'


export const skillsImage = (skill) => {
  const skillID = skill.toLowerCase();
  switch (skillID) {
    case 'bootstrap':
      return bootstrap;
    case 'c':
      return c;
    case 'canva':
      return canva;
    case 'cplusplus':
      return cplusplus;
    case 'css':
      return css;
    case 'git':
      return git;
    case 'html':
      return html;
    case 'css':
      return css;
    case 'java':
      return java;
    case 'javascript':
      return javascript;
    case 'matlab':
      return matlab;
    case 'microsoftoffice':
      return  microsoftoffice;
    case 'mysql':
      return mysql;
    case 'numpy':
      return numpy;
    case 'opencv':
      return opencv;
    case 'photoshop':
      return photoshop;
    case 'php':
      return php;
    case 'premierepro':
      return premierepro;
    case 'python':
      return python;
    case 'pytorch':
      return pytorch;
    case 'tensorflow':
      return tensorflow;
    case 'pandas':
      return pandas;
    case 'scikitlearn':
      return scikitlearn;
    case 'sqlite':
      return sqlite;
    case 'gradio':
      return gradio;
    case 'powerbi':
      return powerbi;
    case 'seaborn':
      return seaborn;
    case 'matplotlib':
      return matplotlib;
    case 'plotly':
      return plotly;
    case 'tableau':
      return tableau;
    case 'msexcel':
      return msexcel;
    case 'dbms':
      return dbms;
    case 'vscode':
      return vscode;
    case 'github':
      return github;
    case 'streamlit':
      return streamlit;
    break;
  }
}
