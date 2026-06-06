import { Content, Footer, Header } from 'antd/es/layout/layout'
import './App.css'
import { Col, Row } from 'antd'



function App() {  

  const layoutStyle  = {
     background:'cornflowerblue',
  };

  const asideStyle = {
    background: 'Pink',
    minHeight: '422px'
  }


  return (
    <>
     <Header className='n_tbdr' style={layoutStyle}>Header</Header>
     <Content className='n_tbdr' >
      <Row>
        <Col span={8} style={asideStyle} className='n_tbdr'>Aside</Col>
        <Col span={16} className='n_tbdr' >Section</Col>
      </Row>
     </Content>
     <Footer className='n_tbdr' style={layoutStyle}>Footer</Footer>
    </>
  )
}

export default App
