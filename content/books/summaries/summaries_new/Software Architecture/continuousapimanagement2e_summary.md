---
unlisted: true
tags:
  - area/tech
  - context/building
---
[[Software Architecture Shelf]] | [[how_to_software_engineer|How to Software Engineer]] | [[Software Architecture]]

**Continuous API Management** by Mehdi Medjaoui, Erik Wilde, Ronnie Mitra, and Mike Amundsen is a comprehensive guide to managing APIs in an evolving digital landscape. The book emphasizes the importance of treating APIs as products, using a continuous lifecycle approach to maximize their value. It provides maturity models for individual APIs and multi-API landscapes, helping organizations invest resources appropriately based on maturity levels.

Key components of the book include:

- **API-as-a-Product (AaaP) Approach**: Emphasizes designing, deploying, and managing APIs as products, focusing on customer needs and business viability.

- **Ten Pillars of API Product Work**: These pillars form the foundation of API management, covering strategy, design, documentation, development, testing, deployment, security, monitoring, discovery, and change management.

- **Continuous Improvement Model**: Governs changes throughout an API's lifecycle, promoting incremental improvements and managing change velocity.

- **API Product Lifecycle**: Describes five stages—create, publish, realize, maintain, and retire—each with specific tasks and objectives.

- **API Governance**: Discusses the balance between centralization and decentralization, decision mapping, and the implementation of governance patterns.

- **API Styles**: Identifies five styles—tunnel, resource, hypermedia, query, and event-based—and guides on selecting the appropriate style and technology.

- **Team Roles and Structure**: Outlines the roles needed to design, build, and maintain APIs, emphasizing the importance of team structure and culture.

- **API Landscapes**: Explores the complexities of managing APIs at scale, introducing the Eight Vs (variety, vocabulary, volume, velocity, vulnerability, visibility, versioning, volatility) to understand and navigate API landscapes.

The authors, recognized experts in the field, share insights from their extensive experience across multiple industries and enterprise organizations. The book is praised for its holistic approach, providing practical guidance and deep dives into all aspects of API management. It is considered an essential resource for technology leaders and API practitioners aiming to advance their digital strategies using APIs.

Overall, **Continuous API Management** serves as a crucial resource for understanding and implementing effective API strategies, ensuring APIs are developed, managed, and evolved to meet the demands of a connected world.



The text discusses the comprehensive approach to API management presented in the book "Continuous API Management." This book is notable for addressing both the technological and business aspects of APIs, emphasizing the importance of considering human factors in large enterprises. It provides a structured yet flexible framework for delivering APIs at scale, focusing on reliability, security, and consistency. The book encourages API teams to critically evaluate and continuously improve their operations, offering a fresh perspective on the API lifecycle.

The second edition of the book updates the content to reflect advancements in the API management space, acknowledging the persistent challenges organizations face in API adoption, such as complexity, security, and governance. It aims to guide those new to API programs or those looking to enhance their management practices. The framework is designed to be technologically neutral, applicable to various API architectures like REST, GraphQL, and event-driven styles.

Key elements of the book include adopting a product perspective for APIs, establishing effective teams, and focusing on governance, product maturity, and landscape design. These factors form the foundation for a successful API management program. The book is structured to expand the scope of management concerns progressively, covering decision-based governance, API as a product, continuous improvement, and managing API landscapes at scale.

Chapters cover topics such as:

- **API Governance**: Decision-based work essential for API management.
- **API as a Product**: Viewing APIs as products to enhance strategy.
- **Pillars of API Product**: Ten essential pillars for managing API tasks.
- **Continuous API Improvement**: Emphasizing continuous change and adaptation.
- **API Styles**: Exploring common API styles and their suitability for different use cases.
- **API Product Lifecycle**: Managing APIs over their lifecycle.
- **API Teams**: Roles and responsibilities in API management.
- **API Landscapes**: Addressing scale and the eight Vs (variety, vocabulary, volume, velocity, vulnerability, visibility, versioning, and volatility).

The book does not focus on specific API implementations but rather on managing the work of building APIs within complex, evolving systems. It highlights the importance of translating company-specific experiences into shared knowledge that can benefit various organizations. The text underscores the need for companies to adapt to digital transformation, with APIs driving significant business growth. It also notes the disparity between organizations proficient in API management and those struggling with it, often due to the lack of shared expertise.

Overall, the book serves as a reusable guide for navigating the complexities of API management, encouraging readers to develop and refine their API strategies continually. It emphasizes the importance of decision-making and governance in managing API ecosystems effectively.



API management is crucial for aligning APIs with business goals, focusing on both individual APIs and the broader API landscape. Effective API management involves more than just technical aspects; it requires managing an API ecosystem, distributing decision-making, and migrating existing APIs. The ultimate goal is to support business objectives by unlocking organizational value, enabling new applications, revenue streams, and business initiatives. This consumer-centric approach, often referred to as "Jobs to Be Done" (JTBD), emphasizes solving business problems through APIs.

APIs facilitate access to crucial data and products, enabling businesses to discover opportunities and innovate efficiently. They provide a flexible set of tools for building new solutions at reduced costs. Moreover, APIs can streamline internal processes, fostering creativity and bypassing inefficient gatekeeping mechanisms.

Understanding APIs involves distinguishing between the interface, implementation, and instance. The interface provides access, the implementation delivers functionality, and the instance is the operational combination of both. This decoupling allows for flexibility and ease of change. API styles, such as REST or event-driven architecture, play a significant role in API management, requiring a consistent approach to implementation.

API management extends beyond technical aspects to include testing, documentation, security, and runtime monitoring. These are part of the "API pillars," essential for maintaining healthy APIs. Effective management also involves enabling teams to build APIs, emphasizing cross-cutting interests and skills that transcend individual API domains.

APIs progress through maturity stages, requiring different focuses at each stage, from design and build to monitoring and security. Managing a large number of APIs shifts focus from individual implementation details to maintaining a consistent, dynamic ecosystem. This involves decentralizing decision-making, ensuring shared services, and providing guidance to autonomous teams.

Challenges in API management include balancing scope, scale, and standards. Early-stage programs focus on detailed design guidance, while mature programs require broader lifecycle and interaction guidance. As the API program grows, maintaining consistency becomes challenging due to diverse styles and experiences. Successful management involves adapting guidelines to fit different domains and customer needs, fostering diversity rather than eliminating it.



In the context of API management, the focus shifts from prescribing specific actions to providing general guidance as the API ecosystem matures. This involves understanding how APIs interact over time and with external APIs in the industry. Effective management requires adapting guidelines to accommodate cultural and regional differences, especially in global enterprises.

**Scale** is a significant challenge in API management. As the number of APIs and teams grows, so does the complexity of monitoring and managing these APIs. The tools and processes needed to handle a few APIs are vastly different from those required for hundreds spread across various locations. Monitoring runtime behavior becomes crucial to assess system health.

The concept of the API **landscape** is introduced, emphasizing the need to manage interactions between numerous APIs. As the number of APIs increases, so does the likelihood of unexpected interactions and errors. Standards play a vital role in providing consistent guidance for API design and deployment, reducing unexpected changes.

**Standards** are essential for managing a large API landscape. They provide a framework for consistent interaction between components without dictating internal implementations. This approach allows for innovation while maintaining interoperability, similar to how web standards have supported the growth of the internet.

Managing an API landscape involves different challenges than managing a single API. Key areas include scaling technology, teams, and governance. Initially, a limited set of tools may suffice, but as the program grows, technological variety becomes necessary. Teams must also evolve, moving from generalists to specialists as the skills required expand.

Decision-making processes must adapt to a growing ecosystem. Centralized decision-making becomes inefficient, necessitating a distributed approach to accommodate diverse teams and technologies. Governance should transition from detailed instructions to general principles, enabling teams to apply standards effectively while fostering innovation.

In summary, managing an API landscape requires adapting to increased scale and complexity. This involves evolving technology, team structures, and governance models to support a diverse and dynamic ecosystem. By focusing on standards and distributing decision-making, organizations can maintain a healthy and scalable API environment.



API governance is essential for effective API management, though it can carry negative connotations due to associations with control and centralization. Governance is about managing decision-making processes rather than exerting authority. It involves understanding which decisions need governance and where it should occur. Different governance styles impact working cultures, productivity, and product quality.

API governance comprises three foundational elements: decisions, management, and complexity. Effective governance means making high-quality decisions consistently, which is crucial for delivering products and achieving goals. The focus should be on improving decision-making quality rather than exerting control.

Decision management is critical, especially as projects scale and require more decision-makers. Governance helps maintain decision quality across teams. It involves setting constraints, enforcing standards, and ensuring that these are communicated clearly. However, governance has costs, both in maintaining systems and potential impacts on innovation and employee satisfaction.

APIs exist within complex adaptive systems, characterized by interdependent parts that can dynamically adapt. Governance should focus on people and their decisions rather than the APIs themselves. This involves understanding where decisions are made and who makes them. Different organizations may adopt centralized or decentralized approaches, each with its own merits.

Centralized governance, like that of Pendant Software, involves prescriptive rules and guidelines, leading to consistent and high-quality APIs. Decentralized governance, exemplified by Vandelay Insurance, allows teams to innovate and adapt, fostering a dynamic API architecture. Both approaches can be successful, depending on organizational goals.

Effective API governance requires addressing which decisions to manage, where they should be made, and understanding the system's impact. It involves balancing centralized and decentralized decision-making and continuously adjusting strategies to adapt to changes. The goal is to influence decisions positively, helping teams make better API-related choices.

Understanding and managing decisions in complex systems is crucial for successful API governance. By focusing on decision distribution and considering the trade-offs between centralization and decentralization, organizations can create governance systems that enhance API management and align with their strategic objectives.



In a decentralized organization, decision-making freedom is given to individual workers, enhancing resilience and adaptability. However, businesses often require some centralization to reduce risks and steer towards specific goals beyond mere survival, which is different from natural ecosystems where failure can be acceptable. Decision centralization involves constraining decision-making to specific individuals or teams, while decentralization allows individual teams to make their own decisions.

The balance between centralization and decentralization depends on the organization’s context and goals. Key factors influencing decision-making include the availability and accuracy of information, decision-making talent, and coordination costs. Centralized decisions typically cover the entire organization, optimizing for system-wide benefits, while decentralized decisions focus on local optimization, enhancing efficiency and innovation.

Jeff Bezos categorizes decisions into "type 1" (irreversible) and "type 2" (reversible), suggesting centralization for the former to prevent significant negative impacts. Consistency at the system level might necessitate centralizing certain decisions, such as API security configurations, to avoid vulnerabilities.

The scale of operation also impacts decision distribution. Decentralizing decisions increases the demand for talented decision-makers across teams. If talent is limited, centralizing critical decisions with the best available talent can improve decision quality. However, as decision demand increases, coordination costs rise, making it challenging to maintain efficiency.

Decision distribution involves trade-offs, and a nuanced approach can involve distributing parts of a decision rather than the entire decision. This method allows for a mix of system-level and local optimization. Decisions are broken down into elements: inception, choice generation, and selection.

Inception involves recognizing decision-making opportunities, which may require intervention to prevent habitual decision-making or decision blindness. Choice generation identifies possible options, setting the boundaries for decision-making, while selection involves choosing from these options. The scope of choices influences the importance of the selection process.

Ultimately, governance should focus on generating decisions that optimize results while minimizing unnecessary decision-making. This approach balances the need for agility and innovation with system-level consistency and risk management. Effective decision distribution requires careful consideration of both the scope and scale of decisions, leveraging the strengths of both centralized and decentralized approaches.



In API governance, decision-making involves selecting cipher suites and understanding their implications on security and client compatibility. The process can range from choosing from a curated list to having a single mandatory option. The scope of choices influences how decisions are made, emphasizing the trade-off between decision-making investment and selection speed. Distributing decision elements, such as choice generation and selection, can balance system scope and local scope, which is crucial for managing large API landscapes efficiently.

Authorization follows selection, ensuring the choice is valid and safe. It can be explicit, requiring express approval, or implicit, occurring automatically when criteria are met. Explicit authorization enhances decision safety but may slow down processes, whereas implicit authorization speeds up decisions but increases risk. The governance design must consider decision-maker quality, business impact, and risk levels to determine the appropriate authorization method.

Implementation is the next step, where decisions are executed. If implementation is slow or poor, decision-making efforts are wasted. Governance design should account for practical implementation challenges, ensuring decisions are implementable and adaptable to changing contexts. Decisions should be open to challenge, allowing for continuous improvement and adaptation to business strategy changes.

Decision mapping breaks down decisions into elements, allowing distribution across the organization. This approach balances efficiency and thoroughness by assigning decision elements to appropriate teams. For example, in API style decisions, a centralized team might handle research, while API teams handle selection and implementation, maintaining speed and quality.

Decision mapping examples include programming language selection, where centralized choice generation constrains options, allowing teams to optimize locally. In tool selection, decentralized choice generation and selection enhance agility, with centralized authorization to manage risks. These mappings help balance local optimization with system-level constraints.

Designing an API governance system involves decision distribution based on impact, scope, and scale, enforcement of constraints, incentivization for decentralized decisions, and adaptability through continuous improvement. Enforcement and incentivization are crucial for shaping decision outcomes, depending on whether decisions are centralized or decentralized.

Measuring the impact of governance changes is essential, using existing process indicators or establishing new ones. API governance patterns, like design authorities, illustrate how centralized teams ensure decision quality through formal reviews or self-service tools. These patterns demonstrate the application of decision distribution, enforcement, incentivization, and measurement in governance systems.



The text outlines various governance patterns for managing API development, focusing on decision-making, enforcement, and the distribution of expertise within organizations. 

1. **Design Authority**: This pattern involves a centralized team responsible for quality control, ensuring new APIs fit business needs, conform to standards, and meet security requirements. The design authority can either have the power to stop changes if quality is not met or function without direct authority, relying on audit notes to highlight risks. This pattern centralizes expert decision-makers, but can become a bottleneck as all API changes must go through this team, potentially stalling projects.

2. **Embedded Centralized Experts**: Experts are embedded within API teams to assist in decision-making, acting as internal consultants. This pattern allows for better decisions early on and continuous improvement of central guidance. However, it requires a large pool of experts and can lead to a decentralized decision model if not managed carefully.

3. **Influenced Self-Governance**: This pattern emphasizes team autonomy, with decisions influenced rather than controlled by central teams. Teams are encouraged to follow a "Golden Path" of recommended tools and practices, but have the freedom to choose alternatives. This approach allows for speed and innovation but risks inconsistency and local optimization at the expense of the broader system.

**Implementation Strategies**: Successful governance requires continuous adaptation. Start by embedding experts early to test standards before wide adoption. Implement observability to gather data and automate processes once standards are established. Central teams should be created cautiously to avoid unnecessary overhead.

**Observability and Visibility**: Collecting data on APIs, ownership, runtime traffic, and conformance to standards is crucial. This requires influencing teams to provide necessary data and using infrastructure to automate data collection.

**Operating Models and Standards Management**: Effective governance involves setting up coordination models and managing standards like products. Standards should be clearly defined, maintained, and distributed to avoid becoming outdated or unmanageable.

The text emphasizes that governance involves managing decision-making processes in complex systems, requiring a balance between control and flexibility to achieve organizational goals. 



The text explores decision distribution in API governance, comparing centralization and decentralization, and breaking down decisions into elements such as inception, choice generation, selection, authorization, implementation, and challenge. These concepts are crucial for building an effective API governance system, which is a core aspect of API management. The chapter introduces governance concepts, setting the stage for deeper exploration into API governance challenges, decision-making, and scaling.

The concept of "API as a Product" (AaaP) is emphasized, likening it to other "<Something> as a Service" models, encouraging companies to treat APIs with the same rigor as other products. This involves design thinking, prototyping, customer research, testing, and long-term monitoring. Key lessons include understanding the audience, solving pressing problems, and gathering feedback. Design thinking ensures understanding of the audience and their needs, while customer onboarding and developer experience are vital for product success.

APIs are pivotal in the programmable economy, enabling scalability and discoverability. Developer relations play a crucial role in linking APIs with developers who integrate them into applications. APIs are essential for business strategy, as they allow third-party integration and value creation beyond organizational boundaries. The shift from product competition to platform and ecosystem competition underscores the importance of APIs.

In the digital world, APIs enable businesses to be ubiquitous, integrating into various applications and platforms. This is exemplified in industries like banking, where APIs facilitate embedded finance, allowing banks to offer services across multiple customer experiences. The evolving digital landscape demands APIs for broader reach and integration, as seen with companies like Salesforce and eBay, where significant traffic comes from third-party platforms via APIs.

Design thinking, as practiced by companies like Apple, involves understanding user needs and creating viable business strategies. It requires identifying the audience and their problems, ensuring APIs solve meaningful issues. Internal and external APIs should be treated with AaaP principles, as demonstrated by Amazon's AWS. The "Bezos Mandate" highlights the importance of transforming internal APIs into revenue-generating external services, emphasizing careful planning and execution.

Overall, the text underscores the strategic importance of APIs in modern business, advocating for a product-oriented approach that leverages design thinking and developer relations to maximize API impact and integration.



The text discusses the application of design thinking to APIs, emphasizing the importance of treating APIs as products. This approach, known as the "API-as-a-Product" (AaaP) strategy, was pioneered by Amazon under Jeff Bezos's mandate, which required all teams to expose functionality through APIs designed as if they were to be externalized. This ensures APIs are robust and user-centric.

Design thinking in API development involves understanding the customer, service design, prototyping, testing, and business considerations. Companies are encouraged to educate their API developers on these principles, either through internal training or external courses. The goal is not to turn developers into designers but to improve their understanding of design processes and how to apply them.

Customer onboarding is crucial, akin to Apple's meticulous unboxing experience. The text highlights the importance of a seamless initial interaction with APIs, drawing parallels to Apple's strategy of ensuring products work immediately upon unboxing. This concept is essential in API design, where the "Time to First Hello, World" or "Time to Wow!" (TTW) is critical. A swift TTW can significantly enhance a developer's experience and willingness to use an API.

Stripe is cited as an example of successful API-centric business strategy, focusing on delivering payment services solely through APIs. Their approach underscores the significance of treating APIs as products, aligning technical and business goals.

Twilio's onboarding strategy is also discussed. They aim for a 15-minute onboarding experience, using metrics to identify and mitigate bottlenecks. This focus on reducing friction helps achieve the "Neo moment," a point where developers realize the API's potential, echoing the transformative experience of Neo in "The Matrix."

The text stresses that a great onboarding experience results from good design, comprehensive tutorials, and constant feedback. Companies should design the onboarding process and improve it based on user feedback. This involves making the developer experience as straightforward as possible, from signup to application setup.

Developer experience extends beyond onboarding. It involves maintaining an ongoing relationship with users, adapting to their evolving needs, and continuously improving the product based on feedback. Apple's Genius Bar is highlighted as a model for ongoing customer support, emphasizing the importance of a sustained relationship between the product and its users.

Finally, knowing your audience is crucial for API success. Understanding who uses the API and their needs allows for better-targeted solutions, enhancing both the API's impact and user satisfaction. This focus on the audience ensures that API development is aligned with user requirements and business objectives.



The text focuses on enhancing the developer experience (DX) in API management, emphasizing the importance of API discovery, error reporting, and usage tracking. These elements are crucial in ensuring APIs effectively meet user needs and contribute to business objectives.

### API Discovery
API discovery is essential for developers to find and understand the value of APIs. Discovery often relies on word of mouth and informal networks, as there is no universal API search engine. For external APIs, SEO, marketing, and events help visibility. Internal APIs face challenges with duplication due to poor discoverability, often resolved by creating a central catalog or developer portal. These tools help developers locate APIs, fostering efficient use and reducing redundancy.

### Error Reporting
Errors are inevitable in API usage. Instead of eliminating errors, monitoring and reporting them provides insights into user interactions. Error reporting can be implemented at various stages: end-user, gateway, and service levels. This feedback helps improve the API design and user experience by identifying common issues and areas for enhancement.

### API Usage Tracking
Tracking API usage extends beyond errors to include all interactions. This data helps analyze patterns and effectiveness in meeting business goals. Metrics such as OKRs and KPIs are used to assess success. Usage tracking can reveal inefficiencies, suggesting improvements like combining multiple API calls into a single, more efficient one. This proactive approach enhances both performance and user satisfaction.

### Developer Experience
Creating a positive DX involves making APIs safe and easy to use. Safety measures include designing APIs to minimize risks, such as adding an "undo" function for critical operations or requiring elevated access for sensitive actions. Clear documentation with warnings can also prevent misuse.

Ease of use is achieved through intuitive naming conventions and reducing complexity. Providing comprehensive documentation, including FAQs and "How Do I" guides, supports developers in efficiently utilizing APIs. Offering functional examples can serve as valuable resources for developers, improving their productivity and satisfaction.

### Conclusion
Improving API discovery, error reporting, and usage tracking, along with ensuring safety and ease of use, are key to enhancing DX. These efforts not only facilitate better API adoption but also align with organizational goals, driving success in API programs.



Support forums and chat channels are crucial for API communities, providing spaces for developers to ask questions, share solutions, and contribute to bug fixes and feature requests. Forums serve as knowledge repositories, while chat channels offer real-time, personalized support. In-person support through API evangelists and events like meetups can enhance developer engagement. Building strong relationships with developers by making APIs user-friendly can improve the overall developer experience.

Developers play a pivotal role in the API economy by transforming products into platforms and ecosystems. APIs lower integration costs, encouraging developers to build on them, thus accumulating value. Companies like Twilio have successfully leveraged developer evangelism to become central in the application economy. Developers are key influencers, guiding API adoption and integration within organizations.

Developer relations for APIs involve engaging with communities, providing code resources, and creating content. The "three Cs"—community, code, and content—are essential for effective developer relations. Community engagement includes attending events and fostering connections. Providing code samples and SDKs helps developers integrate APIs efficiently. Content, such as technical updates and case studies, attracts and retains developers.

APIs can be categorized as "APIs as a Product" (AaaPs) or product APIs. AaaPs like Stripe and Twilio are standalone services, while product APIs support existing platforms like Salesforce and Facebook. Developer relations strategies differ for each type, focusing on maximizing integration for AaaPs and enhancing platform value for product APIs.

Aligning KPIs with APIs is critical for long-term success. The experiences of Twitter and Slack illustrate the importance of aligning business models with API strategies. Twitter's restrictive API policies hurt its developer ecosystem, while Slack's open API model fostered community growth.

Tracking success in developer relations involves measuring API awareness, acquisition, activation, retention, revenue, and referrals. Key metrics include visits to developer portals, content engagement, registered developers, and public speaking engagements. Open source contributions can also enhance API awareness and community growth.

In summary, effective developer relations require a strategic focus on community, code, and content, aligning API strategies with business goals, and continuously tracking and adapting to developer needs and feedback.



### API Metrics and Strategies

**Developer and Application Tracking:** Monitoring the number of applications per developer account is crucial, especially when APIs are reused across multiple applications. This indicates valuable user engagement and can serve as an effective word-of-mouth promotion.

**API Call Metrics:** Initially, tracking the total number of API calls helps focus marketing strategies and increase API usage. However, this metric loses relevance unless tied to business models like pay-per-call or affiliate programs.

**Third-Party Integrations:** Expanding reach through partnerships with platforms that have existing developer communities can enhance acquisition. Successful integrations can reverse the integration effort, attracting more applications to your platform.

**API Activation Metrics:** Understanding developer engagement early in the onboarding process is vital. Key metrics include the Time to First Hello World (TTFHW), which should ideally be under 15 minutes to enhance activation rates. Differentiating between casual and power users can guide resource allocation and support efforts.

**API Retention Metrics:** Retention metrics focus on maintaining active relationships with developers. Important metrics include the number of "valuable" applications, which provide visibility, user attraction, or revenue. Tracking active end-user tokens helps assess application growth and user retention.

**API Revenue Metrics:** These metrics evaluate the revenue generated by API usage. Direct revenue is straightforward if tied to payments, while indirect revenue requires linking API metrics to business KPIs. This supports developer relations and internal investment.

**API Referrals:** Leveraging satisfied API users as ambassadors can foster interest. Monitoring conversation activity and mentions across platforms like Twitter and Reddit is essential. Engaging speakers and developers who reference your API can strengthen community advocacy.

**Funding API Consumers:** Creating investment funds for developers using your APIs can foster loyalty and align interests. This strategy, used by companies like Twilio and Stripe, offers developers a monetization path and encourages platform loyalty.

**API Monetization and Pricing:** Balancing value retention and ecosystem traction is challenging. Pricing strategies vary between infrastructure (usage-based) and SaaS models (value-based). Key pricing dimensions include data freshness, precision, consumability, scope, quantity, performance, maintenance, support, license, and branding.

**Simple Pricing Models:** The API economy favors straightforward pricing for adoption. Complex models require more sales support, while transparent pricing facilitates self-service onboarding and better price estimation.

The API-as-a-Product (AaaP) approach emphasizes understanding user needs, effective onboarding, and continuous developer experience management. Companies like Apple and Amazon have successfully adopted these principles, leading to loyal communities that support long-term API success.



In the text, the concept of "API pillars" is introduced as foundational elements necessary for building and maintaining a successful API product. These pillars are divided into ten categories: Strategy, Design, Documentation, Development, Testing, Deployment, Security, Monitoring, Discovery, and Change Management. Each pillar represents a domain of work and decision-making critical to the API's success.

**Strategy** is the first pillar, emphasizing the importance of aligning the API's goals with the organization's strategy. This involves understanding why the API is being developed and how it will provide value. The strategy should be flexible, allowing for adjustments based on performance and changes in the business environment. Strategic goals can range from increasing business capabilities to monetizing assets or fostering innovation.

**Design** focuses on the API's interface, which is the primary interaction point for users. Good design improves the developer experience (DX) by making the API intuitive and easy to use. Key considerations include vocabulary, style, interactions, safety, and consistency. The design should align with the strategic goals and cater to the needs of the target user community.

**Documentation** is crucial for providing clear and comprehensive information to users, supporting the API's usability and adoption. It should be well-structured and accessible, contributing positively to the overall developer experience.

**Development** involves the actual creation and implementation of the API, ensuring it meets the design specifications and strategic objectives. This pillar requires collaboration among various teams to align with the overall API strategy.

**Testing** ensures the API functions correctly and meets quality standards. It involves validating the API's performance, security, and usability, which is essential for maintaining trust and reliability.

**Deployment** covers the process of releasing the API to users. It requires careful planning to ensure smooth transitions and minimal disruptions. This pillar includes considerations for scalability and availability.

**Security** is a critical pillar, focusing on protecting the API from unauthorized access and vulnerabilities. It involves implementing robust security measures and continually monitoring for potential threats.

**Monitoring** involves tracking the API's performance and usage to gather data for strategic decision-making. It supports the continuous improvement of the API by providing insights into user interactions and system health.

**Discovery** refers to making the API easily findable and accessible to potential users. This pillar supports the growth of the user base by enhancing visibility and understanding of the API's capabilities.

**Change Management** addresses the need for adaptability in the API's lifecycle. It involves managing updates and changes in a way that minimizes disruption and maximizes value.

Overall, these pillars provide a comprehensive framework for managing the complexities of API development and ensuring the product aligns with organizational goals. By focusing on these areas, teams can build robust, user-friendly APIs that drive business success.



To maximize the value of a design interface, it's crucial to test assumptions and refine decisions through processes such as prototyping and stakeholder involvement. Lightweight processes involve creating a prototype, using it, and iterating based on feedback. Heavier processes include stakeholder meetings, vocabulary codesign, user surveys, and iterative testing. The choice between these processes depends on strategic considerations, such as the interface's market exposure.

API description formats like WSDL for SOAP, OpenAPI for CRUD HTTP APIs, and Protocol Buffers for gRPC simplify design by enabling prototype generation, persistence, and sharing. Design governance involves setting boundaries to balance usability and flexibility, often through centralized style guides. Sharing interface models, such as mandating OpenAPI descriptions, facilitates consistency but limits design options.

Documentation is critical for user onboarding and enhancing developer experience. It can be delivered through reference materials, tutorials, and interactive tools like API explorers. Effective documentation combines "tell don’t teach" (factual) and "teach don’t tell" (experiential) approaches to cater to diverse user needs. Investment in documentation should align with the API's strategic value, with public APIs generally requiring more comprehensive documentation than internal ones.

Development decisions focus on implementation strategies that adhere to interface design while ensuring scalability and maintainability. The choice of technology, architecture, and tools like API gateways impacts development efficiency and flexibility. Gateways reduce deployment costs but limit customization to predefined functions. Development must align with interface design, requiring updates to implementation with interface changes. Collaboration between design and development teams is crucial to ensure practical and feasible implementations.

Overall, API strategy involves balancing design processes, documentation efforts, and development decisions to create a robust, user-friendly, and maintainable API product. The integration of design, documentation, and development pillars ensures a cohesive and effective API lifecycle management.



Integrating interface descriptions directly into code can help synchronize implementation and interface, reducing the risk of discrepancies. This can be achieved by using API description formats or annotations within the code, which can also generate documentation. Development governance involves decisions about technologies, libraries, and tools, with a trend towards decentralizing these decisions for local optimization. However, decentralization can lead to inconsistency and reduced economies of scale.

API testing is crucial for quality assurance and involves various types of tests, such as usability, unit, integration, performance, security, and production testing. The strategic goal of API testing is to ensure the API meets its objectives and maintains internal consistency. Testing governance decisions revolve around centralizing or decentralizing test processes and determining the extent of necessary testing.

Deployment involves moving the API implementation into an environment accessible to users, ensuring instances are consistent, available, and adaptable. The complexity of modern architectures and high expectations for reliability and immediate updates necessitate careful deployment decisions. Immutability can help reduce uncertainty by preventing changes to deployment packages, while monitoring can detect issues early.

Automation in deployment can speed up processes but comes with costs related to setup and maintenance. APIOps, akin to DevOps, applies these practices specifically to APIs, emphasizing efficiency and adaptability. Deployment governance includes decisions on release authority and packaging, balancing speed and safety.

Overall, effective API management requires integrating interface descriptions, careful governance of development and testing, robust deployment strategies, and strategic use of automation to meet high expectations for reliability and adaptability.



The text discusses the critical considerations for API security and management, focusing on decision-making, security, monitoring, and discovery.

**Decision-Making:**
Organizations must balance centralized and decentralized decision-making to optimize security, compatibility, and scalability. The right team, whether operations, middleware, or architecture, should assess packaging options based on talent distribution and context.

**API Security:**
API security is complex and requires a holistic approach beyond mere technological decisions. Key security goals include protecting the system, ensuring legitimate use, and safeguarding data privacy. Implementing security features such as identity extraction, client authentication, and rate limits is essential. Cultural shifts towards a security-first mentality and processes to prevent insecure changes are crucial. API security must integrate with broader company strategies, balancing openness with security.

**Security Governance:**
Decisions impacting API security must be authorized, focusing on context and trusted zones. Security needs vary; APIs handling sensitive data require more scrutiny than those for internal use. Centralized decisions can standardize security but may overlook innovative needs, while distributed decisions require team expertise.

**OWASP API Security Project:**
The OWASP API Security Project offers guidance on securing APIs against common threats. It emphasizes understanding security principles before design and development.

**12 API Security Principles:**
1. **Confidentiality:** Limit access to authorized users.
2. **Integrity:** Ensure data accuracy and detect changes.
3. **Availability:** Guarantee reliable access.
4. **Economy of Mechanism:** Keep design simple.
5. **Fail-Safe Defaults:** Deny access by default.
6. **Complete Mediation:** Validate access to all resources.
7. **Open Design:** Use open protocols and standards.
8. **Least Privilege:** Minimize permissions.
9. **Psychological Acceptability:** Match security to threat level.
10. **Minimize Attack Surface:** Limit exposure.
11. **Defense in Depth:** Use multiple security layers.
12. **Zero-Trust Policy:** Treat all APIs as untrusted by default.

**Monitoring:**
Effective API management requires comprehensive monitoring of system health, API health, and usage data. Consistent data collection and analysis help improve the API product. Decisions on what to monitor should balance cost and consistency with industry standards.

**API Discovery:**
APIs must be discoverable to be valuable. Discovery involves design-time (promoting and documenting APIs) and runtime (helping clients locate APIs). Design-time discovery targets human users, while runtime discovery assists machine clients, especially in complex systems.

Overall, the text emphasizes the importance of strategic decision-making, robust security practices, effective monitoring, and discoverability to ensure successful API management and deployment.



### API Product Design and Discovery

**Design-Time Discovery:**
Effective API discovery requires comprehensive documentation and strategic marketing. For external APIs, this involves search engine optimization, community engagement, and targeted advertising based on user context. For internal APIs, discoverability is crucial to prevent resource wastage due to duplicated efforts. Effective internal marketing might involve integrating APIs into corporate registries and engaging directly with development teams.

**Key Decisions for Discovery Governance:**
- **Discovery Experience:** Design a consistent user experience using appropriate tools and target audience considerations.
- **Advertising Timing:** Decide whether marketing decisions are centralized or left to individual teams.
- **Quality Maintenance:** Ensure the accuracy and relevance of discovery systems over time.

### Change Management in APIs

**Goals:**
- Choose strategic changes.
- Implement changes swiftly.
- Avoid breaking existing systems.

**Key Decisions:**
- **Release Speed vs. Safety:** Determine which changes require rapid deployment and which need careful management.
- **Communication:** Inform relevant stakeholders about changes, often through API versioning.

### Using the Pillars Together

API development requires a holistic approach, integrating various pillars such as design, documentation, development, and testing. This integration supports strategic alignment and effective implementation.

**Planning and Design:**
- **Design Alignment:** Continuously test design decisions against strategic goals.
- **Prototyping:** Use modern tools to create early prototypes and test feasibility.
- **Boundary Definition:** Especially in microservices, define component boundaries early to align with strategic goals.

**Creation:**
- Use established software development methodologies (e.g., Agile, Scrum) to manage API creation.
- Focus on integrating interface, implementation, and strategic value.

### Conclusion

API product development involves a complex interplay of discovery, change management, and strategic alignment. By leveraging the pillars of design, documentation, development, and testing, organizations can create APIs that meet user needs and support business goals.



In API development, three main approaches are commonly used: documentation-first, code-first, and test-first. Each method serves different needs and contexts.

**Documentation-First Approach**: This strategy emphasizes designing the API's human interface before coding. The focus is on creating comprehensive documentation that outlines how the API should be used, allowing teams to test the usability with potential developers early on. This approach prioritizes learnability and consumer focus, making it ideal for projects where developer experience is paramount. However, it can lead to discrepancies between documented aspirations and actual implementation capabilities, especially if downstream dependencies cannot be altered.

**Code-First Approach**: Here, the primary focus is on developing the API's internals before finalizing documentation. This method is beneficial for projects where release speed is more critical than usability, such as internal microservices. Documentation in this approach often follows the implementation and may be more technical, using formats like OpenAPI. While efficient, it can make APIs harder for external developers to consume unless additional layers are added.

**Test-First Approach**: This modern method applies Test-Driven Development (TDD) principles to APIs, prioritizing testability. It involves writing test cases before implementation, ensuring that the API meets desired outcomes from the start. This approach enhances API reliability and predictability but can increase development time and costs. Often, teams combine this with documentation-first strategies for balanced development.

**Operational and Security Considerations**: Modern API development integrates DevOps and DevSecOps practices, emphasizing quick delivery and security. DevOps tools like CI/CD pipelines, containerization, and observability tools streamline deployment and monitoring. Security is enhanced through automated threat detection and zero-trust models, ensuring robust protection against vulnerabilities.

**Runtime Platforms**: Technologies like Kubernetes, service meshes, and serverless architectures reduce operational complexity and support scalable, resilient API development. These platforms standardize deployment and management, although they require specialized knowledge and can introduce initial complexity.

Overall, choosing the right approach and tools depends on project goals, team capabilities, and the desired balance between speed, usability, and security. Each method and technology impacts the API lifecycle, requiring careful consideration to optimize development and operational efficiency.



Managing API change is crucial for a successful API management strategy. Changes can significantly impact software, products, and user experiences, potentially causing problems if they alter an API’s behavior unexpectedly. APIs often have numerous dependencies, making change management essential. Change is inevitable due to the need for bug fixes, developer experience improvements, or code optimization. Managing API changes involves handling interfaces, code, data, documentation, tools, and processes.

Embracing changeability as a feature of your API can lead to more frequent improvements and risk-taking. A continuous improvement philosophy for APIs involves small, incremental changes to enhance the API product. Changes should aim to improve developer experience and reduce maintenance costs. Incremental improvements allow for experimentation and adaptation, avoiding large, disruptive changes.

Three models for continuous improvement are highlighted:

1. **Deming’s Plan-Do-Study-Act (PDSA) Cycle**: This iterative method involves planning a change, implementing it, studying the results, and acting on the findings. It’s effective for complex systems and aligns with methodologies like Lean, Kaizen, and Agile.

2. **Boyd’s OODA Loop**: This model involves observing, orienting, deciding, and acting quickly. It’s suitable for competitive environments where speed is crucial.

3. **Goldratt’s Theory of Constraints (TOC)**: Focuses on identifying and addressing bottlenecks to improve system efficiency. It’s useful for organizations not under immediate market threat, allowing for focused improvements.

To implement continuous improvements, organizations should consider tools, organizational design, and effort reduction. Tools and automation can enhance speed and safety, reducing human error. Organizational design should support efficient decision-making processes, especially in large teams managing multiple APIs.

Improving the speed and quality of API changes is vital for maintaining competitiveness and enhancing user experiences. Tools like CI/CD can automate testing and deployment, reducing costs and errors. However, introducing new tools requires careful planning and experimentation.

In summary, managing API change involves embracing continuous improvement, utilizing established models, and optimizing tools and organizational processes to enhance change velocity and maintain high-quality API products.



Coordinated decision-making in API changes often slows down progress due to the complexity of organizational design and culture, which cannot be easily purchased like tools. Eliminating unnecessary efforts in API development can significantly enhance change speed and reliability. For instance, internal APIs may require less documentation than public ones. Understanding the API product lifecycle, which includes managing changes to the interface, implementation, and supporting assets, is crucial for continuous improvement.

The API release lifecycle mirrors traditional software development processes, like the System Development Life Cycle (SDLC), which includes stages such as initiation, analysis, and maintenance. Iterative approaches, like Agile, allow for flexibility and adaptation to changes, unlike the waterfall model, which requires certainty in requirements. Choosing the right lifecycle process is essential for effective API management.

API interface models define behavior from the consumer's perspective and can be expressed in various forms, such as the OpenAPI specification. These models are crucial for design and impact all lifecycle stages. Consistency across models is vital to avoid conflicts between documentation and implementation. Changes to the interface model can significantly impact consumer applications, especially if there is tight coupling.

Domain-Driven Design (DDD) emphasizes consistent interface models, which should differ from internal implementation models to prevent complications. Changes to the interface should ideally be made before public release to minimize impact on consumers. Loose coupling, as seen in event-driven or hypermedia APIs, can facilitate interface changes with minimal disruption.

API implementation involves expressing the interface model through code and infrastructure. Changes to the implementation can occur independently of the model, such as performance improvements or bug fixes. These changes, while hidden from consumers, can affect reliability and consistency if not managed properly.

An API instance is the running version of the implementation accessible to consumers. Changes to the instance, such as configuration updates, can be independent but impact runtime properties like availability and performance. Proper system architecture design is necessary to minimize the impact of these changes.

Supporting assets, such as documentation and developer tools, are essential for enhancing the developer experience. These assets often need updates in response to changes in the API's interface, implementation, or instance. As the API evolves, the cost of maintaining these supporting assets increases, highlighting the importance of a comprehensive change management strategy.



The text discusses enhancing the developer experience and API changeability, emphasizing continuous improvement for API products. It highlights the impact of modifying supporting assets like documentation, which can enhance user engagement without altering the core API interface. Reducing change costs in these areas through design, tools, and automation is beneficial.

API changeability is challenged by three main costs: effort, opportunity, and coupling. Effort costs involve the resources needed for changes, which can be reduced through efficient processes, tooling, and expertise. Opportunity costs arise from delaying changes to gather more data, but sometimes immediate changes are more beneficial. Coupling costs, especially in API interfaces, restrict change due to dependencies between API and consumers.

APIs act as communication languages between software components, requiring shared knowledge for interaction. Different API styles, such as REST and GraphQL, offer varying levels of coupling and flexibility. REST focuses on resource abstraction, while GraphQL emphasizes query capabilities. The choice of API style affects changeability and coupling.

The text suggests a balance between planning and adaptability, cautioning against over-planning (BDUF) which can stifle agility. Instead, it promotes small, iterative changes to manage risk and foster continuous improvement. Organizations should maintain a clear vision while adapting to new insights, using practices that support ongoing change.

APIs should be treated as third-party interfaces, maintaining stability and reliability. By reducing change costs, the need for extensive upfront planning diminishes, allowing for more responsive and flexible development. This approach aligns with the Agile Manifesto’s preference for responding to change over rigid planning.

Ultimately, the text advocates for a strategic approach to API design and change management, balancing short-term costs with long-term adaptability and improvement.



### API Styles Overview

APIs can be designed using various styles, each suited to different interaction patterns and technological needs. The choice of style impacts how APIs are structured and consumed, and it's crucial to align design constraints, style, and technology for optimal implementation.

#### Tunnel Style

The tunnel style is rooted in exposing existing capabilities from an IT perspective, similar to remote procedure calls (RPC). It involves defining APIs for existing procedures, making it convenient for developers. However, it focuses on implementation rather than consumer needs, often leading to APIs that are hard to use. This style was prevalent in early web services using SOAP, which used HTTP as a transport protocol. Although easy to integrate with existing IT infrastructure, it often exposed complex implementation details, hindering adoption.

#### Resource Style

The resource style shifts focus to consumer needs, exposing resources similar to web pages. It models API functionality from a consumer perspective, allowing interaction with persistent and process-oriented resources. This style is beneficial for hiding implementation details and providing a clear structure for API consumers. However, it may not effectively represent workflows across resources, which can be addressed by the hypermedia style.

#### Hypermedia Style

Building on the resource style, the hypermedia style introduces links between resources, akin to web links. This enables navigation across resources, supporting workflows by providing machine-readable links. It enhances developer experience by clearly indicating possible actions within workflows. Although promising, hypermedia APIs are less common due to the complexity of adapting to a data-driven control flow.

#### Query Style

The query style provides a single entry point to access a large set of resources, allowing consumers to query structured data models. This style is akin to database queries, offering flexibility in retrieving specific data. It requires consumers to understand the data and domain models well. Query-style APIs are effective for single-page applications (SPAs) where shared domain knowledge and coordination are feasible.

### Considerations

Each API style has its strengths and weaknesses, and suitability depends on the specific constraints of the API design task. It's essential to consider the API landscape, audience, and consumer preferences when choosing a style. Understanding these styles enriches the API toolbox, enabling better problem-solving and API design.



The document discusses different API styles, focusing on the event-based style, which contrasts traditional request/response models by allowing servers to notify consumers of events. This style uses infrastructure like Publish/Subscribe (PubSub) patterns or message brokers to manage event delivery. Event consumers can subscribe to specific event types, receiving updates through a centralized delivery fabric, such as Kafka, which supports scalability and resilience.

Choosing the right API style involves considering the problem, consumer needs, and context. No single style fits all scenarios; instead, the choice should reflect the specific API problem, consumer preferences, and the broader API landscape. For example, REST is popular for resource style using HTTP and JSON, while GraphQL dominates the query style. Event-based APIs might use protocols like Server-Sent Events (SSE) or WebSockets for browser applications.

Organizations should avoid rigid adherence to one style, instead embracing diversity to balance coherence and flexibility. This approach accommodates various problems and promotes a resilient API landscape. Recognizing that no single API style is best, organizations should adapt to evolving needs and contexts.

The document also introduces an API product lifecycle with five maturity stages, each marked by milestones. These stages help measure API success and manage changeability costs. To define milestones, organizations should use Key Performance Indicators (KPIs) and Objectives and Key Results (OKRs). KPIs provide insight into performance, while OKRs align objectives with measurable outcomes.

In summary, API styles represent interaction patterns rather than technical details, and selecting a style depends on specific needs and contexts. Embracing multiple styles enhances the API landscape's adaptability and resilience, while a well-defined lifecycle aids in managing API maturity and change costs.



OKRs (Objectives and Key Results) are instrumental for aligning team and individual strategies with organizational objectives, as emphasized by LinkedIn CEO Jeff Weiner. OKRs should focus on stretch goals to create urgency and mindshare. However, using OKRs or KPIs (Key Performance Indicators) is not mandatory for managing APIs; the emphasis should be on setting clear objectives and measurable data to track progress.

To define an API objective, align it with strategic organizational goals, ensuring that achieving the API’s goals benefits the organization. OKRs can cascade throughout a company, aligning individual objectives with broader organizational goals. Other systems like the balanced scorecard also achieve goal alignment.

Common API objectives include usage, registration, consumer type, impact, ideation, revenue, app ecosystem, and internal reuse. It's crucial to have measurable goals to adjust strategies effectively. Douglas Hubbard’s "How to Measure Anything" provides insights into effective measurement, emphasizing decomposing complex goals into measurable parts and learning from others' measurements.

The API product lifecycle includes five stages: create, publish, realize, maintain, and retire. Each stage involves different milestones and considerations:

1. **Create Stage**: This involves conceptualizing a new API or replacing an existing one. The focus is on understanding the API's purpose and audience, allowing for significant changes without high coupling costs. However, delaying publication can increase opportunity costs. The team composition is crucial at this stage.

2. **Publish Stage**: An API is deployed in a production environment for reliable use. The strategic goal should be defined before starting design and development.

3. **Realize Stage**: The API is actively used, and its value is realized within the organization. Continuous feedback and improvements are necessary.

4. **Maintain Stage**: The API requires ongoing support and updates to ensure reliability and performance.

5. **Retire Stage**: The API is phased out when it no longer serves its purpose or is replaced by a better solution.

Incorporating business stakeholders, or "citizen developers," into the API design process enriches understanding and aligns technical specifications with business needs. Arnaud Lauret’s methodology involves asking stakeholders questions about users, actions, and goals, translating business needs into technical terms. This approach fosters collaboration between developers and business stakeholders, ensuring APIs meet both technical and business requirements effectively.



The text outlines the stages of the API product lifecycle, focusing on the "Publish" and "Realize" stages and methodologies for API design and user engagement.

### Publish Stage
- **Characteristics**: An API is deployed to a production environment and made available to developer communities. However, its strategic value is not yet realized.
- **Publishing vs. Deployment**: Deployment alone doesn't equate to publishing. Publishing signals that the API is ready for consumer use.
- **Internal vs. Public APIs**: For public APIs, this stage involves making the API discoverable and usable by third-party developers. Internal APIs might be added to an enterprise catalog for use by other teams.
- **Strategic Value**: Publishing is the first step to realizing strategic value, akin to opening a store without making sales yet.
- **Changeability**: At this stage, changes can be made without short-term loss since consumers aren't yet providing value. However, excessive changes can deter potential users.

### Milestones for the Publish Stage
- **Indicators of Readiness**: Examples include promotion to a production environment, website launch, and registration in a corporate registry.
- **Usage Metrics**: User registrations, API invocations, and documentation views help gauge the API's impact and readiness for changes.

### API User Stories
- **Concept**: User stories in agile methodologies focus on features from the user's perspective. API user stories should align with multiple end-user stories.
- **Internal APIs**: Should cover all end-user needs and features.
- **Granularity**: Avoid overly granular APIs that are tightly coupled with UI, to maintain simplicity and reusability.
- **Third-Party APIs**: For open APIs, new client application stories must be defined to match external user needs.

### Realize Stage
- **Characteristics**: The API is being used effectively, achieving its business or technical objectives, with value trending upward.
- **Objective Definition**: Understanding and defining API objectives is crucial for realizing value.
- **Measuring Realization**: Requires clear objectives and understanding of the API's audience. Engagement levels should be measured to ensure legitimate use.
- **Continual Improvement**: Even after reaching realization, ongoing value extraction and product management are necessary.

### Methodology: Value Proposition Interface Canvas
- **Concept**: Focuses on the API's value proposition rather than just its technical interface.
- **Components**: 
  - **Customer Profile**: Details customer jobs, pains, and gains.
  - **Value Proposition Map**: Maps company resources to customer needs, identifying pain relievers and gain creators.
- **Evaluation Cycles**: Assess the API from the customer's perspective to evaluate the pain and gain provided.

Overall, the lifecycle stages emphasize strategic deployment, user engagement, and continual improvement to maximize the API's value. The methodologies presented aim to align API design with user needs and business objectives.



The API product lifecycle consists of several stages, each with specific goals and methodologies to enhance the API's value and usability. Key stages include:

1. **Maintain Stage**: This stage is characterized by the API being actively used but with stagnant or declining value. The focus is on maintaining stability through bug fixes, compliance updates, and modernization without major changes to attract new users. Risk-averse strategies are emphasized to avoid negatively impacting existing consumers. Automation and self-service are crucial, enabling consumers to manage their API usage independently, thereby reducing operational costs.

2. **Retire Stage**: An API enters this stage when its value no longer justifies maintenance. Reasons can include decreased demand or the emergence of superior alternatives. The retirement process involves planning to minimize costs and impacts on users. Strategies include deprecation warnings and sunsetting policies, which inform users of impending shutdowns and provide alternatives. Communication and strategic planning are vital to ensure a smooth transition without disrupting dependent applications.

3. **Product Lifecycle and Pillars**: The lifecycle stages intersect with various pillars of API management, such as strategy, design, development, and testing. Each stage requires a focus on different pillars. For instance, the create stage emphasizes strategy and design to ensure a robust API model before user adoption. Testing and security are also prioritized to validate design assumptions and implementation feasibility.

Throughout the lifecycle, maintaining a balance between innovation and stability is crucial. Effective API management involves anticipating changes and adapting strategies to sustain value while minimizing costs. The goal is to enhance the API's utility and longevity, ensuring it meets user needs efficiently. This approach involves leveraging automation, self-service, and strategic communication to navigate transitions smoothly and maintain user trust and satisfaction.



In the API product lifecycle, the **Create** stage focuses on developing prototypes, testing the interface design, and implementing the API. The primary objective is to ensure the API works and meets the interface model's requirements while minimizing future maintenance costs. Testing is crucial to identify usability issues early, with investment levels varying based on the API's market context. Security is also a priority, requiring robust measures before the API is published, including access control and infrastructure design. 

The **Publish** stage is when the API becomes available for external use. It involves refining the interface based on user feedback and optimizing the implementation for performance and scalability. Deployment is critical here, ensuring the API is accessible and planning for future demand. Documentation is enhanced to improve user experience, and monitoring systems are established to track API usage and performance. Discovery efforts aim to increase API engagement and visibility.

In the **Realize** stage, the focus shifts to maximizing the API's value while minimizing disruptions to users. Deployment architecture is maintained and improved to handle changing demands. Documentation continues to evolve, reducing learning gaps for new users. Testing strategies are refined to mitigate risks associated with changes. Discovery efforts are more targeted, fostering high-value user communities. Change management becomes crucial, ensuring smooth transitions with minimal impact on users.

The **Maintain** stage prioritizes stability, focusing on monitoring to sustain current usage levels. The goal is to keep the API operational and identify any anomalies that require attention. Monitoring also helps determine when the API's value diminishes enough to consider retirement.

Overall, the lifecycle emphasizes iterative improvements, user feedback, and strategic planning across all stages to ensure the API remains valuable and reliable.



In the final stage of the API lifecycle, retirement, strategy and change management are crucial. The strategy involves supporting existing users, planning migrations to new APIs, and communicating the timeline and steps for deprecation. Goals may include minimizing user loss or reducing support costs. A tactical plan and actions are necessary to achieve these goals. Change management focuses on assessing the impact on users and the organization, and implementing a communication plan aligned with the retirement strategy.

The text also discusses API team dynamics, emphasizing the importance of roles rather than titles. Each company has unique structures, but common patterns in roles exist across organizations. These roles are divided into business and technical categories, focusing on objectives like OKRs (business) and KPIs (technical).

Business roles include:

- **API Product Manager:** Oversees the API lifecycle, ensuring alignment with business goals and developer experience.
- **API Designer:** Manages the design and usability of the API, ensuring it meets business objectives.
- **API Technical Writer:** Creates documentation for stakeholders, requiring effective communication and research skills.
- **API Evangelist:** Promotes API practices within the company, supporting internal users and gathering feedback.
- **Developer Relations (DevRel):** Focuses on external API use, creating promotional materials, and engaging with the developer community.

Technical roles include:

- **Lead API Engineer:** Coordinates technical development, testing, and deployment, paralleling the product manager’s business focus.
- **API Architect:** Designs the API’s architecture, ensuring system compatibility and scalability.

These roles ensure that API teams can effectively manage the API lifecycle and align with organizational goals. The text highlights the importance of company culture and collaboration among API teams to maintain consistency and effectiveness in API programs.



The text outlines the roles and responsibilities within API teams, emphasizing the importance of each role in different stages of the API lifecycle. Here's a concise overview:

### API Roles and Responsibilities

- **API Architect**: Advocates for the overall software architecture, ensuring security, stability, and reliability metrics are met.
- **Frontend Developer (FE)**: Focuses on the consumer experience, implementing the API registry and consumer portal.
- **Backend Developer (BE)**: Implements the API interface, ensuring reliability and consistency.
- **Test/QA Engineer**: Validates API design and functionality, writing tests for interoperability, scalability, and security.
- **DevOps Engineer**: Manages API deployment, monitoring performance, and maintaining environments.

### Team Composition and Role Dynamics

- Roles represent areas of expertise; not every role needs a unique person.
- Individuals can belong to multiple teams.
- Team composition changes with the API maturity stages, affecting primary and secondary roles.

### API Lifecycle Stages

1. **Create**:
   - **Primary Roles**: Product Manager, Designer, API Lead.
   - **Activities**: Develop strategy, design interface, engineer implementation.
   - **Supplementary Roles**: API Evangelist, DevOps, API Architect.

2. **Publish**:
   - **Primary Roles**: Product Manager, Technical Writer, DevOps.
   - **Activities**: Write documentation, design deployment architecture, publish API.
   - **Supplementary Roles**: Frontend Developer, Designer, API Evangelist.

3. **Realize**:
   - **Primary Roles**: DevOps, Product Manager.
   - **Activities**: Improve deployment architecture, manage changes.
   - **Supplementary Roles**: Designer, Test/QA Engineer, API Architect.

4. **Maintain**:
   - **Primary Roles**: DevOps, DevRel, API Architect.
   - **Activities**: Optimize monitoring, support users, identify system changes.
   - **Supplementary Roles**: Product Manager, API Lead.

5. **Retire**:
   - **Primary Role**: Product Manager.
   - **Activities**: Develop retirement strategy.
   - **Supplementary Roles**: DevRel, API Evangelist, API Architect, DevOps.

### Team Scaling and Coordination

- API teams must adapt as the API evolves, requiring flexible role assignments.
- In organizations with multiple APIs, coordination across teams is crucial to maintain a healthy API program.

This structured approach ensures that all aspects of API development and management are covered efficiently throughout the API's lifecycle.



In "Team of Teams," Stanley McChrystal emphasizes the need for organizations to scale the fluidity of teams across entire organizations as they grow more interdependent. This involves creating strategies that allow teams to maintain independence while ensuring effective collaboration. Spotify's model, outlined by Henrik Kniberg and Anders Ivarsson, serves as a prominent example of such an approach. Their model includes four key elements: Squads, Tribes, Chapters, and Guilds.

**Squads** are small, self-contained teams similar to Scrum teams, responsible for specific tasks within a product group. **Tribes** are collections of squads focused on a larger product scope, maintaining a size that fosters diversity without overwhelming complexity, adhering to Dunbar's number. **Chapters** facilitate knowledge sharing among individuals with similar roles within a tribe, while **Guilds** extend this sharing across multiple product groups, promoting cross-team communication and consistency.

The Spotify model balances team independence with cooperation, allowing for effective scaling. However, successful adaptation requires tailoring the model to fit the specific context and constraints of an organization, considering factors such as organizational value, goals, and talent distribution. Organizational value impacts team scaling, with different industries prioritizing different aspects, such as technology investment or customer experience.

Organizational scale also plays a role, as larger companies may need strategies to maintain fast-moving API teams connected with stakeholders, while smaller startups must avoid bottlenecks. The distribution of expertise is crucial, as talent varies across companies, influencing how teams are scaled. Some organizations adopt a centralized approach to distribute expertise, while others, like Spotify, use a decentralized model.

Company culture significantly influences team dynamics and decision-making processes. A consistent culture can ensure consistent outcomes, even with decentralized decision-making. Mel Conway's observations, known as Conway's Law, highlight how organizational structures impact system designs. Effective companies balance clear and flexible boundaries, adapting as projects evolve.

Spotify's model-driven design approach aligns team structures with APIs, allowing for adjustments based on real-world discoveries. This dynamic alignment helps maintain effective collaboration and adaptability in scaling teams. Ultimately, successful scaling requires understanding and adapting models to an organization's unique context, ensuring alignment with its culture, values, and goals.



The text explores how team dynamics and organizational culture influence API management and software development. It emphasizes the importance of designing teams that align with APIs and software components, using models like Team Topologies by Matthew Skelton and Manuel Pais. The approach integrates Conway’s Law, which suggests that system design mirrors organizational structure, and highlights the need for continuous cultural management.

Robin Dunbar's research on optimal team sizes is crucial here, with Dunbar's Number suggesting that humans can maintain stable social relationships with up to 150 people. This concept is applied to team sizes, advocating for smaller teams (Dunbar Levels One and Two) to minimize communication costs and enhance efficiency. For instance, companies like Spotify implement small, agile teams to foster innovation.

The text also delves into the challenges of managing a "landscape of teams" within large organizations, drawing parallels to managing a landscape of APIs. Christopher Alexander's concept of a "mosaic of subcultures" is introduced as a way to organize teams into diverse, interconnected groups. This approach encourages diversity and strength within an organization, avoiding homogeneous or isolated team structures.

Culture is a critical factor in fostering innovation and experimentation. The text emphasizes that culture, more than strategy, drives company success. Encouraging experimentation within safe boundaries allows for innovation without risking significant disruptions to operations. Decentralized experimentation across multiple teams is preferred over centralized hubs to reduce vulnerability and enhance creativity.

The text concludes by highlighting the need for a shift in leadership style from controlling to enabling, akin to a gardener nurturing an ecosystem. This approach is essential for managing a company’s API landscape, which involves multiple APIs and teams. The focus is on creating an environment that supports innovation and adapts to evolving challenges, ensuring the organization remains resilient and competitive.



An API landscape encompasses all APIs published by an organization, varying in maturity stages and audience types (private, partner, public). It aims to facilitate the design, implementation, and operation of APIs to meet business goals like faster product cycles and easier testing. As the landscape grows, standardization becomes crucial for consistency, though it requires time and investment. Reusing existing standards like JSON or XML is often beneficial, as it reduces complexity and effort.

API archaeology involves identifying and understanding existing integrations, often referred to as proto-APIs, which are non-API interaction mechanisms that indicate integration needs. This practice helps organizations recognize integration patterns and decide which proto-APIs might be replaced with modern APIs.

Managing an API landscape at scale involves balancing centralized design rules with decentralized freedom. Centralized integration aims for optimization but can hinder changeability. Decentralization, exemplified by the web, focuses on loose coupling, allowing individual components to change without affecting others. The goal is to avoid the pitfalls of SOAP, which emphasized accessibility but neglected capability delivery management.

Platforms play a key role in API landscapes, providing a foundation for value exchange. They vary in reach and capabilities, affecting user engagement and innovation. A successful platform should not dictate specific implementation methods but rather be based on principles, protocols, and patterns, allowing flexibility and adaptation to new challenges.

The web serves as an exemplary model with its robust and flexible architecture, focusing on interfaces for information exchange rather than implementation specifics. This approach has enabled it to handle organic growth effectively. In summary, a well-managed API landscape leverages standardization, recognizes historical integration patterns, and embraces flexible platform principles to support evolving business and technical needs.



Uniform Resource Identifiers (URIs) are crucial for web interactions, identifying resources that protocols interact with. The web is largely HTTP-based, but other protocols like FTP, WebSockets, and WebRTC exist. The evolution of protocols, such as HTTP/2 and HTTP/3, focuses on efficiency with minimal semantic changes from HTTP/1.1. Patterns, like OAuth, solve common problems and evolve with changing requirements. Early web authentication was simple but evolved as the web grew, highlighting the importance of platform evolution.

API landscapes reflect language landscapes, where APIs act as languages for service interaction. Key aspects include API style, protocol, and technology sublanguages. Managing these languages requires balance; over-unification stifles innovation, while too much variety introduces unnecessary complexity. The carrot method promotes language reuse by demonstrating utility, allowing the set of promoted languages to evolve with time.

API management at scale involves automating tasks and using "infrastructure APIs" to expose information like API health. This standardization simplifies automation and supports landscape evolution. Guidance on API practices should evolve, tracking status from "experimental" to "historical." This structured guidance helps manage large API landscapes by repeating design elements across APIs.

Understanding API landscapes involves balancing changeability with optimization for specific goals. APIs should provide comprehensive information, becoming self-serve products. While not every API needs to be polished for mass use, standardization aids in developer experience. Observing and supporting evolving practices is key to landscape-level management.

The "Eight Vs" framework—variety, vocabulary, volume, velocity, vulnerability, visibility, versioning, and volatility—guides API landscape management. Variety refers to APIs created by different teams on various platforms for diverse users. Managing variety involves balancing constraints to prevent an overwhelming array of API styles while allowing flexibility for scenarios that benefit consumers. Governance over time is crucial for evolving landscapes without hindering future adaptability.



API landscapes are dynamic and evolve over time, necessitating flexibility in design preferences and governance. It's crucial not to rely solely on a single set of API design preferences, as technologies and consumer demands change. For instance, while some may prefer GraphQL, it's important to support various technologies to accommodate evolving consumer preferences. This adaptability should be embedded from the start, balancing the cost of variety with the value delivered by specific APIs.

Standardizing API vocabularies enhances coherence across landscapes. APIs function as languages, defining interactions through patterns, protocols, and representations. Reusing standardized vocabularies, like RFC 7807 for error messages, prevents the need to reinvent the wheel and facilitates understanding across APIs. The choice between formal and informal standards depends on context and the potential benefits of adoption.

Enterprise Information Models (EIMs) aim for a comprehensive organizational model but often become outdated as systems evolve. A pragmatic approach views the EIM as the union of capabilities accessible via APIs, focusing on vocabulary findability and reusability rather than achieving a perfect model. This approach ensures that domain models are actionable, and what isn't exposed through APIs isn't part of the EIM.

Vocabularies can be managed as complete interaction representations, building blocks, or shared data types, often supported by registries. Effective vocabulary management involves making vocabularies easily findable and reusable, allowing API teams to leverage existing building blocks rather than starting from scratch. Tooling can facilitate this by providing designers with defined choices, as seen in HTTP's evolving vocabularies.

As organizations embrace digital transformation, the volume of APIs can grow rapidly, necessitating scalable management strategies. An API-as-a-product mindset encourages the proliferation of APIs, enabling faster service combination and evaluation. Managing volume becomes a policy-driven task, with maturity allowing for efficient handling.

Velocity in API landscapes is achieved by giving teams autonomy in design and development, minimizing process slowdowns. Decoupling delivery, allowing independent changes and deployments, is crucial for reducing delivery time. Platforms support this by decentralizing integration, enhancing velocity while maintaining robustness. The web exemplifies this balance, where rapid change is possible despite inherent brittleness.

Overall, API landscapes require ongoing management to accommodate variety, volume, and velocity, while ensuring vocabulary coherence and adaptability to evolving technologies and consumer demands.



API landscapes are complex environments requiring careful management to balance the benefits of agility and speed with the risks of increased attack surfaces. APIs enable businesses to restructure quickly and outsource capabilities, but they also create dependencies that can be problematic. For instance, when Twitter acquired Smyte in 2018 and shut down its APIs without warning, companies relying on those services faced significant issues. This highlights the importance of treating dependencies as brittle and building resilience into services to handle interruptions responsibly.

Security and safety in API landscapes are crucial. Safety involves treating all dependencies as unreliable, while security focuses on preventing unauthorized access and disruptions. The visibility of APIs is also a significant challenge, especially in large, decentralized settings. Effective visibility requires APIs to be discoverable, well-represented, and searchable. Shared vocabularies across APIs can enhance visibility and facilitate better integration.

Versioning in API landscapes should avoid breaking changes and focus on extensibility. Semantic versioning, using a MAJOR.MINOR.PATCH pattern, helps manage changes by indicating compatibility and the nature of updates. This approach minimizes disruptions for users and allows APIs to evolve without requiring extensive relearning.

Volatility is inherent in decentralized systems, where services can change or disappear. Developers must adopt practices that account for potential failures and ensure applications are resilient against variations in the runtime environment. Techniques like graceful degradation, common in web applications, are essential for maintaining robustness in API landscapes.

The continuous evolution of API landscapes parallels the development of the web. As business and technology evolve, so must the architecture and principles of API landscapes. Maturity involves understanding the landscape's dynamics and investing in improvements. Structuring guidance is crucial, separating the "what" from the "how" and providing clear rationales ("why") for requirements. This approach fosters a community-driven evolution of best practices, enabling developers to contribute to and refine the landscape's guidelines.

Overall, managing an API landscape is an ongoing process that requires balancing agility with resilience, ensuring security, and fostering visibility. By treating APIs as evolving entities and continuously refining practices, organizations can harness the full potential of their API ecosystems.



In the API landscape, effective team collaboration is crucial for productivity and managing the evolving culture of API design and development. A key challenge is the decommissioning of APIs and communicating this to consumers. APIs should have mechanisms like the HTTP Sunset header to announce decommissioning, specifying resources and timing to ensure a grace period for users. Implementation can be managed through configuration or API gateways. Additionally, APIs with registered consumers can use reliable channels, like email, to communicate changes.

Organizations often publish API guidelines, such as those compiled in the API Stylebook by Arnaud Lauret, reflecting their approach to API management. These guidelines can be distributed as PDFs, HTML, or through version control systems like GitHub, which supports collaboration and updates. Effective guidance should be testable, allowing for automated compliance checks.

Guidance has a lifecycle: experimental, implementation, deprecation, and historical. This lifecycle allows guidance to evolve, ensuring it remains relevant and effective. Compliance levels and exception processes can also be defined to manage guidance adherence.

The Center for Enablement (C4E) plays a pivotal role in managing API guidance, driving API programs, and preventing bottlenecks. It acts as a collector and editor of guidance, supporting API teams with infrastructure and tooling to facilitate compliance without hindering progress. The C4E also focuses on integrating nonfunctional requirements into the development culture, exemplified by Netflix's Chaos Monkey, which tests service resilience.

The C4E's goal is to balance ease of API production and consumption, continuously gathering feedback to evolve the API landscape. It must decide when to invest in aspects of the landscape, such as scalability, to support the growing number of APIs.

The C4E team supports API product teams by evolving along with the landscape, initially through shared roles and eventually as a dedicated team. It influences decision-making and aggregates information, helping teams make informed choices. Compliance roles ensure adherence to regulations, ideally integrating testing into the delivery pipeline. Infrastructure and tooling support is also provided to streamline alignment with guidance.

Overall, the C4E ensures that API teams can efficiently create and manage APIs, fostering an environment where guidance is continuously improved and effectively implemented across the organization.



The landscape level plays a crucial role in enabling teams to effectively address and verify guidance by providing necessary tooling and infrastructure. This support allows teams to focus on business needs rather than conforming to landscape constraints. Tools like API linting, integrated into CI/CD pipelines, automate testing and reduce effort for development teams. The Center for Enablement (C4E) supports API product teams by offering guidance and infrastructure, allowing them to focus on business problems and scale API maturity effectively.

The concept of API landscape maturity involves continuous evolution, guided by the "eight Vs," which serve as principles for improvement. This process is dynamic, adapting to changing development practices and consumer needs. The landscape's value lies in its ability to support product development and consumer needs. Maturity is measured by the landscape's support capacity.

Variety in an API landscape involves balancing coherence and flexibility. Excessive uniformity or diversity can hinder problem-solving. Mature management of variety involves documenting choices, evolving them as needed, and ensuring that tooling and support can adapt incrementally. This approach allows for experimentation with new solutions without disrupting existing support structures.

Vocabulary management is key to API landscape maturity. APIs must identify potential vocabulary evolution points and manage them responsibly, often through versioning or registries. This approach decouples vocabulary management from individual APIs, allowing for independent evolution. Supporting registries at the landscape level, similar to IANA's model, can facilitate this process.

Volume management in an API landscape focuses on scalability, allowing APIs to be created, changed, and withdrawn as needed. The landscape should handle volume without influencing strategic decisions. Economies of scale may justify support or automation investments, leading to coherence and ease of understanding for users. However, support should not be the exclusive method for achieving tasks.

Overall, the landscape architecture should simplify adaptation to changing needs, ensuring continuous improvement and support for API teams. This involves strategic investments, tooling, and support that align with evolving requirements and promote effective API development.



In managing an API landscape, volume maturity is crucial. It involves monitoring how API teams design, build, and operate their products, and considering investments in support or automation when it offers a good return on investment (ROI). The key is to identify repetitive design or implementation activities and improve productivity through support and automation. This requires an actively monitored API landscape, enabling data-driven decisions. A scalable strategy is to adopt the "API the APIs" principle, ensuring APIs expose information about themselves, which aids in building support and automation.

Volume maturity also involves understanding the API landscape's evolution by collecting data from API gateways or development platforms. This facilitates managing the landscape's trajectory and handling larger volumes. An effective volume maturity strategy includes observability of API information, which assists in making informed investment decisions.

Velocity in API landscapes refers to the fast-paced changes due to the increasing number of APIs and their product-like treatment, evolving in response to user feedback. Mature velocity handling allows for necessary API releases and updates, supporting a high rate of change. APIs should be designed for changeability, with extensibility as part of the design culture. Consumers must handle evolving APIs resiliently, decoupling their evolution from the APIs they consume.

Increasing API change velocity involves reducing coordination overhead, possibly through microservices. With more consumers, coordinating updates becomes costly, requiring strategies like semantic versioning or stable versions to manage velocity effectively. Agility is a primary driver, necessitating a consumption model that accommodates changing services. Identifying and improving factors that hinder velocity is an ongoing process.

Vulnerability in API landscapes arises as more APIs are added, increasing potential vulnerabilities. APIs may be private, partner, or public, each with different security needs. Centralized security, like API gateways, helps manage traffic and potential issues. Balancing speed and safety is crucial, with vulnerability management often requiring prescriptive actions due to higher risks.

Exposing personally identifiable information (PII) through APIs poses legal and reputational risks. GDPR compliance adds complexity, making vulnerability management essential. API products should document stored information to manage potential risks. Securing APIs is vital to an organization's information security strategy, with vulnerability management fitting into a decentralized API-focused IT landscape.

Visibility in API landscapes involves making APIs observable, following the "API the APIs" principle. This ensures that all necessary information is accessible through APIs, supporting landscape management and automation. Over time, as volume and velocity increase, better support is needed, often built on top of APIs. Encapsulation is fundamental, with APIs serving as the sole interaction interface. Practices circumventing this, such as shared libraries, undermine the API strategy. Exposing dependencies through APIs is crucial to maintain visibility and manageability.

Overall, API landscape maturity involves balancing volume, velocity, vulnerability, and visibility, ensuring efficient and secure API management while adapting to evolving needs and technologies.



In the context of API landscapes, visibility is crucial for exposing dependencies through APIs to ensure there are no hidden side channels. As the API landscape expands, visibility must extend to landscape-level discoverability, where standardized API information can enhance usability and aggregation. This creates a feedback loop where visibility needs at the landscape level influence API-level visibility requirements. A mature visibility strategy may involve separating "landscape-assisting" components from functional aspects, potentially requiring robust security practices.

Versioning is essential for maintaining velocity in API landscapes, allowing for quick adaptation to feedback or evolving requirements. Different API styles, such as tunnel, resource, hypermedia, query, and event-based, require unique versioning strategies. Consistent versioning across the landscape helps minimize disruption. While generic models are still developing, current practices involve making conscious choices about versioning support and managing changes effectively. A strategy that balances stability with operational complexity, like Google's disciplined change policy, can be beneficial.

Volatility in API landscapes arises from distributed systems' complex failure modes, necessitating a shift in developer practices. Applications should handle API dependencies with resilience, employing defensive programming and graceful degradation to manage failures. Volatility management involves tracing errors and ensuring failures do not cascade through dependencies. Early investment in handling volatility is crucial, especially as the landscape grows and services vary in stability.

In managing an evolving API landscape, companies must distinguish between single API lifecycle management and landscape-wide management. This involves understanding the challenges of scope, scale, and standards. Establishing clear boundaries or "red lines" helps define non-negotiable constraints, guiding innovation while maintaining alignment with business goals and culture. Adopting a platform mindset over a project-based approach supports continuous improvement and sustainable API management.

Overall, the journey toward API landscape maturity involves balancing visibility, versioning, and volatility while aligning with organizational goals and fostering an environment conducive to continuous improvement.



The text discusses the shift from a project mindset to a platform mindset within organizations, particularly in managing API landscapes. A project mindset focuses on short-term, measurable initiatives like improving API governance or engaging consulting firms for audits. While efficient, this approach can hinder holistic decision-making and long-term improvements due to disconnected teams and temporary funding.

To transition to a platform mindset, organizations should aim to establish enduring teams and funding. This involves building a business case for ongoing support, selecting firms that consider the broader API landscape, and developing specialized skills within consistent teams. The goal is to create a sustainable environment that supports continuous improvement and adaptation.

In designing platforms, it’s crucial to consider the needs of consumers, producers, and sponsors. For consumers, the landscape should meet their needs through variety, volume, and visibility. Identifying primary consumers and aligning design decisions with their needs is essential. For producers, the focus should be on making it easier for API teams to build APIs that satisfy consumer demands. Understanding the specific needs of different teams, such as those using specific technologies, helps shape effective landscape decisions.

Sponsors, who provide funding and set goals, must also be considered. The landscape should be understandable and align with their business strategies, ensuring long-term support and success. Tools and methodologies, like the Platform Design Toolkit, can assist in designing solutions that focus on user needs and encourage iterative testing, measuring, and learning.

Adopting a "test, measure, and learn" approach is recommended for managing complex API landscapes. This involves making small changes, learning from them, and iterating. Strategies differ for new "greenfield" platforms and existing "brownfield" ones. Greenfield strategies might start with API development and evolve into landscape-level features, while brownfield strategies focus on improving existing APIs with measurable progress.

API lifecycle pillars and landscape aspects are interconnected. The lifecycle pillars—strategy, design, documentation, development, testing, deployment, security, monitoring, discovery, and change management—should align with landscape aspects like variety, volume, vocabulary, velocity, vulnerability, visibility, versioning, and volatility. Each pillar requires attention as landscapes grow and change shape, demanding adjustments in strategy and tactics.

As landscapes expand, controlling API design and implementation becomes challenging, leading to increased variety. Strategies must evolve to address this, focusing on aspects like variety, volume, and velocity. The text emphasizes the importance of aligning API initiatives with business goals and adapting to the evolving ecosystem to ensure the successful management of API landscapes.



In managing an evolving API landscape, embracing diversity in technology stacks and product groups is crucial. Instead of enforcing uniform practices, focus on shared principles across teams. This approach acknowledges the natural increase in variety as the landscape grows. Volume management involves prioritizing APIs that deliver business value, are maintainable, and align with business goals. Consider scalable platforms such as cloud services or Function-as-a-Service (FaaS) environments to handle increased traffic efficiently.

Velocity in an API ecosystem reflects both the speed and frequency of changes. To manage this, establish processes that facilitate minor changes while controlling major ones through formal reviews. An effective API strategy extends beyond technical aspects, involving the entire organization to prevent bottlenecks in processes like credit reviews and customer approvals.

API design in a landscape context requires viewing APIs as part of a product family. Harmonization in design benefits developers using multiple APIs, though individual APIs can still be optimized for specific consumer needs. Design variety should be embraced when product-driven but should follow established patterns to avoid unnecessary complexity. Vocabulary alignment across APIs promotes coherence and avoids conflicting domain models, although harmonization should be cost-effective and focus on observable vocabularies relevant to the API.

Versioning is key to decoupling service evolution, allowing APIs to evolve at their own pace. APIs should expose versions to make changes visible, aiding both landscape management and consumers in adapting to new features. Documentation, influenced by API maturity, ranges from basic reference to integrated, self-describing formats. Investment in documentation should align with API maturity and consumer needs, with the landscape providing guidance and tooling for effective documentation practices.

Documentation variety allows teams to select styles that best suit their API's design and audience. Harmonizing documentation vocabularies aids in reusing existing documentation, enhancing consistency across APIs. Versioning in documentation ensures consumers can track API changes and facilitates better decision-making regarding updates. Providing guidance on documenting versions and ensuring navigable version histories can improve usability and insight into API evolution.

Overall, managing an API landscape involves balancing diversity, volume, velocity, design, vocabulary, versioning, and documentation to create a cohesive and efficient ecosystem.



API documentation and development are crucial components of managing API landscapes. The focus should be on guiding teams on "what" to produce rather than "how" to produce it, allowing flexibility in toolchain choices while ensuring visibility for consumers and landscape insights.

Development plays a key role in API landscapes, emphasizing the importance of freedom in choosing languages and tools. This flexibility enhances productivity and adapts to changing protocols and patterns. Supporting variety in development approaches is essential, yet maintaining some continuity ensures economies of scale and critical mass around development practices.

Velocity in API development is about rapid deployment and adaptation to changing requirements, influenced by development and deployment pipelines. A larger developer community accelerates the evolution and resolution of issues, making it vital to balance variety with organizational critical mass for effective problem-solving.

Versioning is critical in API landscapes, requiring responsible practices to manage complexity and service dependencies. Semantic versioning provides insights into API dynamics, aiding in observing and managing development velocity.

Volatility, inherent in distributed API landscapes, presents challenges that require suitable development languages, tools, and practices. Handling volatility well ensures stability and quality in API products. Patterns like Backend for Frontends (BFF) can help manage volatility by isolating it within backend systems while simplifying frontend API availability.

Testing is essential for API landscapes, with challenges increasing as the landscape grows. Automated testing is crucial to handle the non-linear growth in testing demands. Volume, velocity, vulnerability, and volatility are key aspects to address in testing.

Volume challenges arise with the rapid increase in required test coverage. Automated tests can scale more efficiently than manual tests, helping manage this growth. Ensuring test environments reflect production demands is vital as traffic increases.

Test velocity is crucial to avoid backlogs in continuous development environments. Techniques like parallel testing, virtualization, and canary builds can enhance testing speed and safety. Parallel testing distributes tests across multiple machines, reducing test times. Virtualization allows safe testing with production-like traffic, aiding in vulnerability and volatility testing. Canary builds test changes in a limited scope before full deployment, ensuring stability.

In summary, managing API landscapes involves balancing variety, ensuring rapid development and deployment, responsibly handling versioning and volatility, and maintaining robust testing practices. These elements together enhance the effectiveness and stability of API ecosystems.



In API lifecycle management, canary testing is a strategy to improve testing velocity by releasing updates to a small group of users before a full rollout. This approach relies on basic testing, partial release capabilities, effective monitoring, and quick rollback options. As API landscapes grow, they face increased vulnerability and volatility. Vulnerability arises from more endpoints, more users, and external partners, necessitating robust testing to handle state management and protect against potential misuse. Volatility increases with complexity, where minor bugs or missing components can disrupt large systems, as seen in the 2016 Node.js "left-pad crisis."

To mitigate these challenges, integrating test expertise into development teams is crucial. This "shift left" approach helps prevent errors and reduces the need for extensive testing later. Deployment, a critical API program pillar, requires automation to scale effectively and reduce volatility. Automated deployments, as advocated by the DevOps and continuous delivery movements, ensure consistent and repeatable processes, minimizing human error and variability.

Deployment velocity is categorized into two types: Type 1 focuses on shortening individual release cycles, while Type 2 aims to increase the overall number of releases. Distributed release management, as practiced by companies like Etsy, can enhance Type 2 velocity by decentralizing release responsibilities. Effective versioning, using semantic patterns, helps track internal changes without affecting external interfaces, maintaining stability and reducing volatility.

To further manage volatility, deployments should avoid breaking changes, ensure deterministic packages, and support instant reversibility. This involves creating self-contained release packages and maintaining consistent environments to predict deployment outcomes accurately. In cases of unexpected issues, the ability to quickly rollback changes without data loss is essential.

In summary, managing an evolving API landscape requires careful consideration of testing strategies, deployment automation, and effective versioning to address increased vulnerability and volatility. By integrating testing expertise early in the development process and adopting automated, predictable deployment practices, organizations can better manage the complexities of a growing API ecosystem.



In managing an evolving API landscape, several key aspects are crucial: security, velocity, vulnerability, visibility, monitoring, and discovery. Each plays a vital role in ensuring the robustness and efficiency of API systems.

**Security** is paramount, especially as the landscape grows. Basic security elements like identification, authentication, and authorization become more challenging. A major challenge is the velocity of changes, which can create bottlenecks in production releases. To address this, components should be designed to operate securely even when access controls aren't fully in place. Automated security testing during the build cycle can catch issues early, reducing the cost and risk of runtime damage.

**Vulnerability** increases with the landscape's growth, as more components and interconnections are added. To manage this, rely on policy-driven security implementations for easier monitoring and debugging. Push responsibility for security tracking to the team level, supported by adequate tooling. This decentralization allows teams to manage their components' security effectively.

**Visibility** is crucial for understanding and anticipating security issues. Implement logging and dashboarding to provide real-time views of network activity. This visibility helps teams monitor their interfaces and components, while central security teams can track broader patterns. Logs should be stored in a centralized, accessible manner for effective postmortem analysis.

**Monitoring** is essential for identifying bottlenecks and anomalies. As the API landscape expands, centralized monitoring can become overwhelmed. Distributing monitoring tasks to teams helps manage volume and provides meaningful insights. A central repository can aggregate selective data for broader pattern recognition, relying on team-level details for problem resolution.

**Discovery** involves making APIs findable and usable. Initially, curated lists were sufficient, but as landscapes grow, a more dynamic approach is needed. Inspired by web discovery evolution, API discovery benefits from content-based search and popularity ranking. While APIs differ from web content, similar principles can apply, focusing on service descriptions and dependency graphs.

**Variety** in API documentation is influenced by maturity, audience, and available tooling. Sophisticated solutions integrate documentation, discovery, and other developer experience factors, supporting efficient API lifecycle management.

Overall, the effective management of API landscapes requires a balance of decentralization and central oversight, leveraging automated tools and practices to maintain security, visibility, and discoverability. This approach ensures that as the landscape grows, it remains resilient and adaptable to new challenges. 



In managing the API lifecycle, it's crucial to recognize the built-in biases of tools and remain adaptable. The principle of "API the APIs" emphasizes exposing all necessary information within the API itself to aid discovery and ranking, akin to SEO practices. As API landscapes expand, discoverability becomes essential not just for finding APIs but also for understanding and ranking them effectively. Schema.org exemplifies how structured vocabularies can enhance web content discoverability, a principle applicable to APIs by promoting terms that increase visibility.

Volume management is about making as much relevant information visible as necessary, evolving over time. This continuous evolution mirrors web discoverability, where the landscape adapts to new needs. Versioning is another critical aspect; APIs should document all versions to aid discoverability and manage changes without disrupting consumers. Semantic versioning divides changes into patch, minor, and major versions, guiding consumers on the impact of updates.

Change management is a lifecycle pillar that minimizes disruptions through extensibility and operational models. It involves planning for change, supported by vocabulary, visibility, and versioning. Vocabulary management can be decoupled from APIs, allowing shared vocabularies to evolve independently, enhancing design and evolution. Velocity in change management is crucial, focusing on product planning and iteration without hindering progress. Feedback from API teams on velocity impacts is vital for improving guidance and tooling.

Visibility in change management involves balancing consumer needs for stability with the necessity of making changes visible. A consistent approach to versioning across APIs adds value by providing stability. The landscape/lifecycle matrix connects landscape aspects with lifecycle pillars, focusing on observability and feedback to guide API development. The "why/what/how" model ensures API and implementation practices evolve independently, maintaining continuity.

This chapter integrates lifecycle pillars with landscape aspects, emphasizing maturity and distributed decision-making to enhance API ecosystems. Companies should develop their unique landscape/lifecycle matrix to continuously improve as they mature, leveraging internal decision-making processes to guide and share responsibility.



The book explores API management by focusing on four key elements: governance, product, culture, and scale. It begins with the concept of API governance, emphasizing decision-based work and mapping decisions to manage API tasks effectively. The API-as-a-Product approach is introduced, treating APIs as products that address specific problems for a target audience, starting with a single use case for easier management.

The text covers the API lifecycle stages: create, maintain, publish, realize, and retire, providing tools to manage these stages consistently. It also highlights the importance of nurturing a company-wide ethos of continuous improvement and creating trust and experimentation at the team level, which are essential for a successful API program.

The book discusses scaling API management, introducing the concept of API landscapes and system optimization. Governance, products, culture, and scale interact in complex ways at this level. The book aims to offer guidelines for managing these interactions as you develop your API landscape.

Key strategies include embracing complexity, using the API product lifecycle to guide decisions, and applying incremental improvement techniques like Deming’s PDSA cycle. The book encourages experimentation, learning from small changes, and continuous improvement without relying solely on Agile or DevOps methodologies.

The text emphasizes the timeless nature of core concepts like governance, product, culture, and scale, which remain relevant despite evolving technologies. The approach is adaptable, allowing organizations to create APIs that meet long-term user needs rather than succumbing to short-term trends.

Overall, the book provides a framework for API management that focuses on decision quality, continuous learning, and adaptation to complex systems. It encourages using a structured approach to tackle challenges and leverage opportunities for improvement, ensuring a robust API management system that evolves with the organization. 



The text provides a comprehensive overview of API management, focusing on key concepts, methodologies, and best practices for effective implementation and governance. It highlights the importance of managing change continuously, emphasizing synchronization with documentation and staying true to interface design. The text discusses the role of infrastructure APIs and infrastructure-as-a-service (IaaS) platforms in fostering innovation and managing evolving landscapes.

API lifecycle management is a central theme, detailing stages such as create, maintain, publish, realize, and retire, with a focus on applying API pillars like design, development, security, and testing throughout these stages. The importance of iterative release approaches and the use of frameworks like JTBD (Jobs to Be Done) and PDSA (Plan-Do-Study-Act) for continuous improvement is underscored.

The landscape management section delves into the challenges of API archaeology, the evolution of API landscapes, and the structuring of guidance through the eight Vs: variety, velocity, versioning, visibility, vocabulary, volatility, volume, and vulnerability. These factors influence API maturity and the management of large-scale operations, highlighting the balance between centralized and decentralized integration.

The text also covers the roles and responsibilities within API teams, emphasizing the impact of API maturity on team dynamics and the importance of enabling a cultural mosaic for innovation. It discusses the significance of a test-and-learn approach and the strategic application of API pillars during planning and development.

Security is addressed as a critical API pillar, with a focus on holistic approaches, secure failure policies, and minimizing surface attack areas. The text also touches on the integration of DevOps practices and the benefits of early observability implementation.

Key performance indicators (KPIs) and objectives and key results (OKRs) are highlighted as essential tools for measuring success and aligning API objectives with business goals. The text underscores the value of a structured approach to API strategy, emphasizing the need for clear definitions and standardization of vocabulary.

In summary, the text provides a detailed guide to API management, covering lifecycle stages, landscape challenges, team roles, and strategic planning. It offers insights into the integration of security, observability, and performance metrics, emphasizing continuous improvement and innovation within API ecosystems.

---

Related: [[Product Management]], [[Kaizen]], [[books/summaries/Software Architecture/masteringapiarchitecture_summary|Mastering API Architecture]]
