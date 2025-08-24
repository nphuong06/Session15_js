import React, { Component } from 'react'

import EmailForm from './component/baitap1/Bai1'
import ColorForm from './component/baitap2/Bai2'
import BirthDateForm from './component/baitap3/Bai3'
import ProgressForm from './component/baitap4/Bai4'
import Clock from './component/baitap7/Bai7'
import Counter from './component/baitap8/Bai8'
import TodoApp from './component/baitap9/Bai9'
import StudentManager from './component/baitap10/Bai10'
export default class App extends Component {
  render() {
    return (
      <div>
        <EmailForm></EmailForm>
        <ColorForm></ColorForm>
        <BirthDateForm></BirthDateForm>
        <ProgressForm></ProgressForm>
        <Clock></Clock>
        <Counter></Counter>
        <TodoApp></TodoApp>
        <StudentManager></StudentManager>
      </div>
    )
  }
}
