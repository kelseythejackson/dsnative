import React from 'react'
import PropTypes from 'prop-types'

/**
 * A clickable button.
 */
function Button({ kind, size, children, onPress }) {
  return <button data-kind={kind} data-size={size} onClick={onPress}>{children}</button>
}
Button.propTypes = {
  /** Visual style */
  kind: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  children: PropTypes.node.isRequired,
  onPress: PropTypes.func,
  /** @deprecated */
  round: PropTypes.bool,
}
Button.defaultProps = { kind: 'secondary', size: 'md' }
export default Button
