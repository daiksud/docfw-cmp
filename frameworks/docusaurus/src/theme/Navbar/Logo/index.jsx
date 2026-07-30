import React from 'react'
import useBaseUrl from '@docusaurus/useBaseUrl'

export default function NavbarLogo() {
  const mark = useBaseUrl('img/mark.svg')

  return (
    <a className="navbar__brand" href="/docfw-cmp/">
      <div className="navbar__logo">
        <img src={mark} alt="" width="24" height="24" />
      </div>
      <b className="navbar__title text--truncate">docfw-cmp</b>
    </a>
  )
}
