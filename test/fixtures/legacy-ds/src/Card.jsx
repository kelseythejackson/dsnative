import React from 'react'
import PropTypes from 'prop-types'

export function Card({ outlined, children }) { return <div data-outlined={outlined}>{children}</div> }
Card.propTypes = { outlined: PropTypes.bool, children: PropTypes.node }

export function CardHeader({ title }) { return <h3>{title}</h3> }
CardHeader.propTypes = { title: PropTypes.string.isRequired }

Card.Header = CardHeader
