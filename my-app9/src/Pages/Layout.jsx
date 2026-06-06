import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
    <header className='n_tbdr h-80 bg-info text-center fs-2' style={{ height: '100px' }}>Header</header>
    <main className="row n_tbdr g-0 text-center fs-2" style={{ minHeight: '400px' }}>
      <aside className="col-4 bg-success text-center fs-2">Aside</aside>
      <section className="col-8">
        <Outlet/>
      </section>
    </main>
    <footer className='bg-info n_tbdr text-center fs-2' style={{ height: '100px' }}>Footer</footer>
    </>
  )
}
