import {Image, Text, View} from 'react-native'
import AppContainer from '../../../components/AppContainer'
import HeaderBar from '../../../components/HeaderBar'
import Accordion from 'react-native-collapsible/Accordion'
import CommonStyle from '../../../helper/CommonStyle'
import {useState} from 'react'
import styles from './FAQScreenStyle'
import ImageFile from '../../../components/ImageFile'

const CONTENT = [
  {
    id: 0,
    title: 'How can I order?',
    content:
      'You can order easily using our online platform. When you find a product you need, you can add it to cart, login and go through the ordering process. After the order is ready, you will receive order summary to your email. Order summary will also be stored to your account.You can also easily make reorders afterwards by clicking the “reorder” button on any of your previously made orders. After clicking the “reorder” button the cart will open and you can change quantities or products. '
  },
  {
    id: 1,
    title: 'Why should I buy online?',
    content:
      'Speeding up the process. By ordering online you will you will get prices faster and you will be able to go through order confirmation and payment process much faster. This could save days of your time.Traceability: You will have easy access to all of your previous orders any time you want.Reordering:  you can make a re-order anytime based on your previous orders by only couple of clicks. This will save time and effort as you don’t need to go through all the documents and emails from the past.'
  },
  {
    id: 2,
    title: 'What information should I input when order?',
    content:
      'our online ordering system will ask for all the important information you should submit. If you have a VAT number, please remember to submit it. This will make sure the shipment is not delayed because of the lack of VAT number.'
  },
  {
    id: 3,
    title: 'How can I change delivery address?',
    content:
      'Sign in to your account and go to “my account”. On “my account” you can change all your contact information.'
  },
  {
    id: 4,
    title: 'What are the delivery charges?',
    content:
      'Delivery charges are dependent on the shipment requirements. If the products on your order are due to special requirements (for example dry ice) extra fee will be added to the shipment charges. You can see the shipping fees on the checkout process before the payment is made.'
  },
  {
    id: 5,
    title: 'What are the terms and conditions?',
    content: 'You can see the terms and conditions here.'
  },
  {
    id: 6,
    title: 'Can I cancel my order?',
    content:
      'If you want to cancel your order, please do so as soon as possible. If we have already processed your order, you need to contact us and return the product. Please contact hytest@hytest.fi'
  },
  {
    id: 7,
    title: 'How to contact customer service?',
    content:
      'If you have question regarding our online store (ordering, account questions, technical questions), please contact onlinestore@hytest.fi.On pricing and shipping related issues you can contact customer support at hytest@hytest.fi or call +358-2-512-0900.'
  },
  {
    id: 8,
    title: 'Can I return a product?',
    content: 'If you want to return a product, please contact hytest@hytest.fi'
  },
  {
    id: 9,
    title: 'Security',
    content:
      'Our web store is secured with SSL certificate. This means the information you input is encrypted and it will not be available for third parties.'
  },
  {
    id: 10,
    title: 'Shipping cost?',
    content:
      'Shipping costs are dependent on your location and products on your order. Some products need to be shipped in dry ice. These dry ice shipments have a slightly higher shipping fee. Our online store shows the shipping fee and shipping cost automatically on the checkout.'
  }
]

const FAQsScreen = () => {
  const [activeState, setActiveState] = useState([])

  renderHeader = (sections) => {
    const isActive = activeState[0] === sections.id

    return (
      <View style={styles.titleView}>
        <Text style={styles.titleTxt}>{sections.title}</Text>
        <Image
          source={isActive ? ImageFile.upArrow : ImageFile.downArrow}
          resizeMode="contain"
          style={styles.imgStyle}
        />
      </View>
    )
  }

  renderContent = (sections) => {
    return (
      <View style={styles.contentView}>
        <Text style={styles.contentTxt}>{sections.content}</Text>
      </View>
    )
  }

  updateSections = (activeState) => {
    setActiveState(activeState)
  }

  return (
    <AppContainer>
      <HeaderBar isShowBack={true} />
      <Text style={styles.headerTitle}>FAQs</Text>
      <View style={[CommonStyle.flex, CommonStyle.paddingStyle]}>
        <Accordion
          sections={CONTENT}
          activeSections={activeState}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
          sectionContainerStyle={styles.titleSection}
        />
      </View>
    </AppContainer>
  )
}

export default FAQsScreen
