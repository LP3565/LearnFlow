import styles from './index.module.css'

const PageLoading = () => {
  return (
    <div className={styles.pageLoadingContainer}>
      <div className={styles.pageLoadingBox}>
        <div className={styles.pageLoadingItem}></div>
        <div className={styles.pageLoadingItem}></div>
        <div className={styles.pageLoadingItem}></div>
      </div>
      <p className={styles.subTitle}>加载中...</p>
      <h1 className={styles.logo}>LearnFlow</h1>
    </div>
  )
}

export default PageLoading
