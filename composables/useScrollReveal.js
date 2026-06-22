export function useScrollReveal({ threshold = 0.15, rootMargin = '0px 0px -100px 0px' } = {}) {
  let io

  onMounted(() => {
    io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return
        target.classList.add('is-visible')
        io.unobserve(target)
      })
    }, { threshold, rootMargin })
  })

  onUnmounted(() => io?.disconnect())

  function observe(...els) {
    nextTick(() =>
      els.flat().forEach(el => {
        const node = el?.$el ?? el
        if (!(node instanceof Element)) return
        if (!('IntersectionObserver' in window)) {
          node.classList.add('is-visible')
          return
        }
        io?.observe(node)
      })
    )
  }

  return { observe }
}
